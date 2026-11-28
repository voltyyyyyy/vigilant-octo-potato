const section = document.querySelector('[data-discussion]');
const form = section.querySelector('form');
const list = section.querySelector('ol');
const availability = section.querySelector('.discussion-availability');
const feedback = section.querySelector('[role="status"]');
const button = form.querySelector('button');
const empty = section.querySelector('.discussion-empty');
const endpoint = '/api/comments/' + section.dataset.discussion;

async function loadComments() {
  try {
    const response = await fetch(endpoint, {cache: 'no-store'});
    if (!response.ok) throw new Error('Unavailable');
    const {comments} = await response.json();
    if (!Array.isArray(comments)) throw new Error('Invalid response');
    for (const comment of comments) {
      const entry = document.createElement('li');
      const byline = document.createElement('strong');
      const body = document.createElement('p');
      byline.textContent = comment.name || 'Anonymous';
      body.textContent = comment.body;
      entry.append(byline, body);
      list.append(entry);
    }
    empty.hidden = comments.length !== 0;
    availability.hidden = true;
    form.hidden = false;
  } catch {
    availability.textContent = 'Discussion is unavailable on this deployment.';
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const fields = new FormData(form);
  const body = fields.get('body').trim();
  if (!body) {
    feedback.textContent = 'Enter a comment.';
    return;
  }
  button.disabled = true;
  feedback.textContent = 'Submitting…';
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({name: fields.get('name'), body, website: fields.get('website')})
    });
    const result = await response.json();
    if (response.status !== 202 || result.status !== 'pending') {
      feedback.textContent = result.error || 'The comment could not be submitted.';
      return;
    }
    form.reset();
    feedback.textContent = 'Submitted for approval.';
  } catch {
    feedback.textContent = 'Discussion is unavailable. Your comment is still in the form.';
  } finally {
    button.disabled = false;
  }
});

loadComments();
