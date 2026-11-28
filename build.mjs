import { readFile, writeFile, mkdir, readdir, copyFile, cp, lstat, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import katex from 'katex';

const md = new MarkdownIt({ html: false });
const input = 'notes';
const out = 'dist';
const programme = 'Turing AI Scholars Programme';
const courses = [
  {
    code: 'SC2500',
    name: 'Probability and Statistical Inference',
    href: '/sc2500/',
    description: 'Model uncertainty, learn from samples, and make predictions from data. Work through the derivations, then test your intuition in three interactive experiments.'
  },
  {
    code: 'SC1302',
    name: 'Ethics',
    href: '/sc1302/',
    description: 'Compare accounts of moral judgment, consequences, reasons, and duties.'
  }
];
const [sc2500, sc1302] = courses;
const labHref = sc2500.href + 'labs/';

const read = path => readFile(path, 'utf8');
const escape = md.utils.escapeHtml;
const slug = value => value.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const anchor = (title, heading) => notes.get(title)?.headings.get(heading);
const linkPattern = /^\[\[([^\]\n]+)\]\]/;
const notes = new Map();
const assets = (await readdir(join(input, 'assets'))).filter(name => name.endsWith('.svg'));
const equations = { inline: 0, display: 0 };
function math(expression, displayMode) {
  equations[displayMode ? 'display' : 'inline']++;
  return katex.renderToString(expression.trim(), { displayMode, throwOnError: true, strict: 'ignore', trust: false });
}

md.block.ruler.before('paragraph', 'display_math', (state, start, end, silent) => {
  const line = index => state.src.slice(state.bMarks[index] + state.tShift[index], state.eMarks[index]);
  if (line(start).trim() !== '$$') return false;
  if (silent) return true;
  let close = start + 1;
  while (close < end && line(close).trim() !== '$$') close++;
  if (close === end) throw new Error('Unclosed display math');
  const token = state.push('display_math', '', 0);
  token.content = Array.from({ length: close - start - 1 }, (_, index) => line(start + index + 1)).join('\n');
  state.line = close + 1;
  return true;
}, { alt: ['paragraph'] });
md.renderer.rules.display_math = (tokens, i) => math(tokens[i].content, true) + '\n';
md.inline.ruler.before('escape', 'inline_math', (state, silent) => {
  if (state.src[state.pos] !== '$') return false;
  const match = /^\$([^$\r\n]+?)(?<!\\)\$/.exec(state.src.slice(state.pos));
  if (!match) return false;
  if (!silent) state.push('inline_math', '', 0).content = match[1];
  state.pos += match[0].length;
  return true;
});
md.renderer.rules.inline_math = (tokens, i) => math(tokens[i].content, false);
md.inline.ruler.before('link', 'wikilink', (state, silent) => {
  const match = linkPattern.exec(state.src.slice(state.pos));
  if (!match) return false;
  if (!silent) state.push('wikilink', '', 0).content = match[1];
  state.pos += match[0].length;
  return true;
});
md.renderer.rules.wikilink = (tokens, i) => {
  const [reference, alias] = tokens[i].content.split('|');
  const [title, fragment] = reference.replace(/^SC2500 notes\//, '').split('#');
  const target = notes.get(title);
  if (!target || (fragment && !anchor(title, fragment))) throw new Error('Unknown link ' + reference);
  const url = target.url + (fragment ? '#' + anchor(title, fragment) : '');
  return '<a href="' + url + '">' + escape(alias || fragment || target.label) + '</a>';
};
const renderImage = md.renderer.rules.image;
md.renderer.rules.image = (tokens, i, options, env, renderer) => {
  const token = tokens[i];
  const source = token.attrGet('src');
  if (!source.startsWith('assets/') || !assets.includes(source.slice(7))) throw new Error('Unknown figure ' + source);
  token.attrSet('src', '/' + source);
  token.attrSet('loading', 'lazy');
  return renderImage(tokens, i, options, env, renderer);
};

for (const file of (await readdir(input)).filter(name => name.endsWith('.md'))) {
  const title = file.slice(0, -3);
  const raw = await read(join(input, file));
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').replace(/^> \[!(?:question|tip)\][^\r\n]*\r?\n> [^\r\n]*\r?\n/gm, '');
  const tokens = md.parse(body, {});
  const headings = new Map();
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].type !== 'heading_open') continue;
    const name = tokens[i + 1].content;
    const id = slug(name);
    if (!id || [...headings.values()].includes(id)) throw new Error('Duplicate heading in ' + title + ': ' + name);
    headings.set(name, id);
    tokens[i].attrSet('id', id);
  }
  const url = title === 'START HERE' ? sc2500.href : sc2500.href + 'notes/' + slug(title) + '/';
  const label = title === 'START HERE' ? 'Start Here' : title;
  notes.set(title, { title, body, url, label, tokens, headings });
}
if (notes.size !== 41 || assets.length !== 25 || new Set([...notes.values()].map(note => note.url)).size !== notes.size) throw new Error('Unexpected content inventory');

const all = [...notes.values()];
const lessons = all.filter(note => /^0[1-8] /.test(note.title));
const courseHome = notes.get('START HERE');
const topicsByLesson = new Map(lessons.map(lesson => [
  lesson.title,
  [...lesson.body.matchAll(/^\d+\. \[\[([^|\]]+)/gm)].map(match => notes.get(match[1].replace(/^SC2500 notes\//, '')))
]));
if (lessons.length !== 8 || [...topicsByLesson.values()].flat().filter(Boolean).length !== 32) throw new Error('Invalid lesson outline');


const ethicsTitles = [
  'Metaethics',
  'Consequentialism and utilitarianism',
  'Agent-neutral and agent-relative reasons',
  'Deontology'
];
const ethicsUrl = title => sc1302.href + slug(title) + '/';
const ethicsTopics = ethicsTitles.map(title => '<li><a href="' + ethicsUrl(title) + '">' + escape(title) + '</a></li>').join('');
const listLink = (url, label, activeUrl) => '<a href="' + url + '"' +
  (activeUrl === url ? ' aria-current="page"' : '') + '>' + escape(label) + '</a>';

function sidebar(activeUrl) {
  const current = all.find(note => note.url === activeUrl);
  const stats = listLink(sc2500.href, 'Start Here', activeUrl) + listLink(labHref, 'Probability Lab', activeUrl) +
    lessons.map(lesson => {
      const topics = topicsByLesson.get(lesson.title);
      const open = current === lesson || topics.includes(current);
      return '<details' + (open ? ' open' : '') + '><summary>' + escape(lesson.label.replace(/^0[1-8] /, '')) + '</summary><ul><li>' +
        listLink(lesson.url, 'Lesson overview', activeUrl) + '</li>' +
        topics.map(topic => '<li>' + listLink(topic.url, topic.label, activeUrl) + '</li>').join('') + '</ul></details>';
    }).join('');
  const ethics = listLink(sc1302.href, 'Start Here', activeUrl) + ethicsTitles.map(title => listLink(ethicsUrl(title), title, activeUrl)).join('');
  const folder = (course, content) => '<details class="course-folder"' + (activeUrl.startsWith(course.href) || activeUrl === '/' ? ' open' : '') +
    '><summary>' + course.code + ' · ' + escape(course.name) + '</summary>' + content + '</details>';
  return listLink('/', 'Start Here', activeUrl) + folder(sc2500, stats) + folder(sc1302, ethics);
}

function pageHead(title, scripts = '', math = false) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + escape(title) + '</title><link rel="stylesheet" href="/site.css">' +
    (math ? '<link rel="stylesheet" href="/assets/katex.min.css">' : '') + scripts + '</head>';
}

function notebook(title, content, activeUrl, options = {}) {
  const course = courses.find(item => activeUrl.startsWith(item.href));
  const crumbs = course ? '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Start Here</a><span aria-hidden="true">/</span>' +
    (activeUrl === course.href ? '<span aria-current="page">' + course.code + '</span>' :
      '<a href="' + course.href + '">' + course.code + '</a><span aria-hidden="true">/</span><span aria-current="page">' + escape(title) + '</span>') + '</nav>' : '';
  const outline = options.headings?.length ? '<aside class="outline" aria-label="On this page"><p>On this page</p><ul>' +
    options.headings.map(([label, id]) => '<li><a href="#' + id + '">' + escape(label) + '</a></li>').join('') + '</ul></aside>' : '';
  return pageHead(title + ' · TAISP Notes', '<script src="/site.js" defer></script>' + (options.scripts || ''), options.math) +
    '<body><a class="skip" href="#main">Skip to note</a><header class="site-head"><a class="brand" href="/">TAISP Notes</a>' +
    '<button type="button" id="nav-toggle" aria-expanded="false" aria-controls="sidebar">Notes</button></header>' +
    '<div class="notebook' + (options.wide ? ' notebook-wide' : '') + '"><aside id="sidebar" aria-label="Note explorer"><label for="search">Search notes</label>' +
    '<input type="search" id="search" placeholder="Search notes" autocomplete="off"><div id="results" hidden aria-live="polite"></div>' +
    '<nav aria-label="Note folders">' + sidebar(activeUrl) + '</nav></aside><main id="main">' + crumbs + content + '</main>' + outline + '</div></body></html>';
}


const formatByCourse = new Map([
  [sc2500, '<p>Semester 2 AY2025/26</p><ul><li>Monday tutorial</li><li>Wednesday in-person lecture</li><li>Three online multiple-choice quizzes</li><li>One final exam</li></ul>'],
  [sc1302, '<ul><li>Two essays</li><li>One quiz with multiple-choice and true/false questions. True/false answers require explanations.</li></ul>']
]);
const discussionScript = '<script src="/comments.js" defer></script>';
function courseDetails(course) {
  return '<section aria-labelledby="course-format"><h2 id="course-format">Course format</h2>' +
    formatByCourse.get(course) + '</section>' +
    '<section class="discussion" data-discussion="' + course.code.toLowerCase() + '" aria-labelledby="discussion">' +
    '<h2 id="discussion">Discussion</h2><p class="discussion-availability">Discussion is unavailable unless comments are enabled.</p>' +
    '<ol aria-label="Approved comments"></ol><p class="discussion-empty" hidden>No comments yet.</p>' +
    '<form hidden><p>Comments appear after approval and are visible to anyone.</p>' +
    '<label>Display name (optional)<input name="name" type="text" maxlength="60" autocomplete="nickname"></label>' +
    '<label>Comment<textarea name="body" rows="4" maxlength="1200" required></textarea></label>' +
    '<div hidden><input name="website" type="text" tabindex="-1" autocomplete="off"></div>' +
    '<button type="submit">Submit for approval</button></form><p role="status"></p></section>';
}

function courseIndex() {
  const pinned = courses.map(course => '<li><a class="course-tile" href="' + course.href + '">' + course.code + ' · ' + escape(course.name) + '</a></li>').join('');
  return notebook('Start Here', '<article><h1>Start Here</h1><p>Turing AI Scholars Programme</p><h2>Courses</h2><ul>' + pinned + '</ul></article>',
    '/', {scripts: '<script src="/portal.js" defer></script>'});
}
const outputPath = resolve(out);
if (outputPath !== join(dirname(fileURLToPath(import.meta.url)), 'dist')) {
  throw new Error('Run this build from the project directory');
}
const outputItem = await lstat(outputPath).catch(error => {
  if (error.code !== 'ENOENT') throw error;
});
if (outputItem && (!outputItem.isDirectory() || outputItem.isSymbolicLink())) {
  throw new Error('Expected a regular dist directory');
}
if (outputItem) await rm(outputPath, { recursive: true });
await mkdir(join(out, 'assets'), { recursive: true });
await cp('labs', join(out, labHref.slice(1)), { recursive: true });
const labSource = await read(join('labs', 'index.html'));
const labContent = labSource.match(/<main id="main" class="wrap">([\s\S]*?)<\/main>/)?.[1];
if (!labContent) throw new Error('Missing lab content');
await writeFile(join(out, labHref.slice(1), 'index.html'), notebook(
  'Probability Lab', '<div class="lab-content">' + labContent + '</div>', labHref,
  {wide: true, scripts: '<link rel="icon" href="./lab.svg" type="image/svg+xml"><link rel="stylesheet" href="./lab.css"><script type="module" src="./lab.mjs"></script>'}
));
await copyFile('_redirects', join(out, '_redirects'));
for (const asset of assets) await copyFile(join(input, 'assets', asset), join(out, 'assets', asset));
const katexDist = join('node_modules', 'katex', 'dist');
await copyFile(join('node_modules', 'katex', 'LICENSE'), join(out, 'assets', 'katex-license.txt'));
await copyFile(join(katexDist, 'katex.min.css'), join(out, 'assets', 'katex.min.css'));
await mkdir(join(out, 'assets', 'fonts'), { recursive: true });
for (const font of await readdir(join(katexDist, 'fonts'))) await copyFile(join(katexDist, 'fonts', font), join(out, 'assets', 'fonts', font));
for (const file of ['site.css', 'site.js', 'portal.js', 'comments.js']) await copyFile(file, join(out, file));
for (const note of all) {
  const folder = join(out, note.url.slice(1));
  await mkdir(folder, { recursive: true });
  const html = md.renderer.render(note.tokens, md.options, {});
  const isCourseHome = note === courseHome;
  const details = isCourseHome ? courseDetails(sc2500) : '';
  const headings = [...note.headings].slice(1);
  if (isCourseHome) headings.push(['Course format', 'course-format'], ['Discussion', 'discussion']);
  await writeFile(join(folder, 'index.html'), notebook(note.label, '<article>' + html + details + '</article>', note.url, {
    math: true, headings, scripts: isCourseHome ? discussionScript : ''
  }));
}

const otherSearchEntries = [];
await mkdir(join(out, 'sc1302'), { recursive: true });
await writeFile(join(out, 'sc1302', 'index.html'), notebook('SC1302 Ethics', '<article><h1>SC1302 Ethics</h1>' +
  '<nav aria-label="Ethics contents"><h2>Contents</h2><ol>' + ethicsTopics + '</ol></nav>' +
  '<h2>Review prompts</h2><ul><li>How do error theory and non-cognitivism differ on truth and falsity?</li>' +
  '<li>How do concerns about measurement and trust challenge utilitarianism?</li>' +
  '<li>How do the universalizability test and the principle of humanity apply to a proposed action?</li>' +
  '<li>What makes a threshold hard to justify in non-absolute deontology?</li></ul>' + courseDetails(sc1302) + '</article>', sc1302.href, {scripts: discussionScript}));

for (const title of ethicsTitles) {
  const folder = join(out, ethicsUrl(title).slice(1));
  await mkdir(folder, { recursive: true });
  const source = await read(join('ethics', title + '.md'));
  const markdown = source
    .replace(/\[\[([^\]\n]+)\]\]/g, (_, target) => {
      if (!ethicsTitles.includes(target)) throw new Error('Unknown Ethics link ' + target);
      return '[' + target + '](' + ethicsUrl(target) + ')';
    })
    .replace(/(?<!\\)\$(?=\d)/g, '\\$')
    .replace(/\$\$([^\n]+?)\$\$/g, (_, expression) => '$' + expression + '$');
  const tokens = md.parse(markdown, {});
  const headings = [];
  const headingLinks = [];
  const used = new Set();
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].type !== 'heading_open' || tokens[i].tag === 'h1') continue;
    const label = tokens[i + 1].content;
    const base = slug(label);
    let id = base;
    let n = 2;
    while (used.has(id)) id = base + '-' + n++;
    used.add(id);
    tokens[i].attrSet('id', id);
    if (tokens[i].tag === 'h2' || tokens[i].tag === 'h3') {
      const title = label.replace(/\*\*/g, '');
      headings.push([title, id]);
      headingLinks.push('<li><a href="#' + id + '">' + escape(title) + '</a></li>');
    }
  }
  const html = md.renderer.render(tokens, md.options, {});
  const contents = headings.length ? '<details class="ethics-contents"><summary>On this page</summary><ul>' + headingLinks.join('') + '</ul></details>' : '';
  otherSearchEntries.push({ title, url: ethicsUrl(title), headings: headings.map(([title, id]) => ({ title, id })), body: source });
  const page = html.replace('</h1>', '</h1>' + contents);
  await writeFile(join(folder, 'index.html'), notebook(title, '<article>' + page + '<p><a href="' + sc1302.href +
    '">Return to SC1302 contents</a></p></article>', ethicsUrl(title), {math: true, headings}));
}

await writeFile(join(out, 'index.html'), courseIndex());
await writeFile(join(out, '404.html'), notebook('Page not found', '<h1>Page not found</h1><p><a href="/">Return to Start Here</a>.</p>', '/404.html'));
const statsSearchEntries = all.map(note => ({
  title: note.label, url: note.url,
  headings: [...note.headings].map(([title, id]) => ({ title, id })),
  body: note.body.replace(/\$\$[\s\S]*?\$\$/g, ' ').replace(/\$[^$\n]*\$/g, ' ').replace(/\[\[([^|\]\n]+\|)?([^\]\n]+)\]\]/g, '$2')
}));
await writeFile(join(out, sc2500.href.slice(1), 'search.json'), JSON.stringify(statsSearchEntries));
otherSearchEntries.push({
  title: 'Probability Lab', url: labHref, body: 'Bayes diagnostic testing prevalence binomial normal approximation posterior updating',
  headings: [
    {title: 'Base rates', id: 'base-rates'},
    {title: 'Binomial to normal', id: 'binomial-clt'},
    {title: 'Normal–normal updating', id: 'posterior'}
  ]
}, {title: 'SC1302 Ethics', url: sc1302.href, body: 'Ethics contents and review prompts', headings: []});
await writeFile(join(out, 'search-index.json'), JSON.stringify([...statsSearchEntries, ...otherSearchEntries]));
console.log('Built ' + notes.size + ' pages and rendered ' + equations.inline + ' inline and ' + equations.display + ' display equations.');

