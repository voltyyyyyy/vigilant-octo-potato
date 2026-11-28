const courses = new Set(['sc2500', 'sc1302']);
const maxBodyBytes = 8192;

function json(data, status = 200, headers = {}) {
  return Response.json(data, {status, headers: {'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers}});
}

async function boundedJson(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new TypeError('Missing body');
  const decoder = new TextDecoder('utf-8', {fatal: true});
  let size = 0;
  let text = '';
  try {
    for (;;) {
      const {value, done} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBodyBytes) {
        await reader.cancel();
        throw new RangeError('Body too large');
      }
      text += decoder.decode(value, {stream: true});
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);

    const match = /^\/api\/comments\/([a-z0-9]+)$/.exec(url.pathname);
    if (!match || !courses.has(match[1])) return json({error: 'Unknown course.'}, 404);
    const course = match[1];
    if (request.method !== 'GET' && request.method !== 'POST') {
      return json({error: 'Method not allowed.'}, 405, {Allow: 'GET, POST'});
    }
    if (!env.COMMENTS_DB) return json({error: 'Discussion is unavailable.'}, 503);

    try {
      if (request.method === 'GET') {
        const {results} = await env.COMMENTS_DB.prepare(
          "SELECT display_name AS name, body, created_at AS createdAt FROM comments WHERE course = ? AND status = 'approved' ORDER BY created_at DESC, id DESC LIMIT 50"
        ).bind(course).all();
        return json({comments: results});
      }

      if (request.headers.get('Origin') !== url.origin) return json({error: 'Submit from the course page.'}, 403);
      if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
        return json({error: 'Expected JSON.'}, 415);
      }
      if (Number(request.headers.get('Content-Length')) > maxBodyBytes) return json({error: 'Submission is too large.'}, 413);
      let data;
      try {
        data = await boundedJson(request);
      } catch (error) {
        return error instanceof RangeError ? json({error: 'Submission is too large.'}, 413) : json({error: 'Invalid submission.'}, 400);
      }
      if (!data || typeof data.body !== 'string' || (data.name !== undefined && typeof data.name !== 'string') ||
          (data.website !== undefined && data.website !== '')) return json({error: 'Invalid submission.'}, 400);
      const name = (data.name || '').trim();
      const body = data.body.trim();
      if (!body || body.length > 1200 || name.length > 60 || /\p{Cc}/u.test(name) || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(body)) {
        return json({error: 'Enter 1–1,200 characters and a display name of at most 60 characters.'}, 400);
      }

      // A single statement enforces a shared course quota and suppresses recent duplicates without tracking readers.
      const recent = Date.now() - 10 * 60 * 1000;
      const {meta} = await env.COMMENTS_DB.prepare(
        'INSERT INTO comments (course, display_name, body, created_at) ' +
        'SELECT ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM comments WHERE course = ? AND created_at >= ?) < 12 ' +
        'AND NOT EXISTS (SELECT 1 FROM comments WHERE course = ? AND body = ? AND created_at >= ?)'
      ).bind(course, name || null, body, Date.now(), course, recent, course, body, recent).run();
      if (!meta.changes) return json({error: 'This comment was recently submitted or the course has reached its short-term limit.'}, 429);
      return json({status: 'pending'}, 202);
    } catch {
      return json({error: 'Discussion is temporarily unavailable.'}, 503);
    }
  }
};
