const search = document.querySelector('#search');
const results = document.querySelector('#results');
const navigation = document.querySelector('#sidebar nav');
const toggle = document.querySelector('#nav-toggle');
const sidebar = document.querySelector('#sidebar');
let index;
document.documentElement.classList.add('js');

toggle.addEventListener('click', () => {
  const visible = sidebar.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(visible));
  if (visible) search.focus();
  else toggle.focus();
});
sidebar.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sidebar.classList.contains('open')) {
    sidebar.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
});
const normalize = value => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
search.addEventListener('input', async () => {
  const query = search.value.trim();
  navigation.hidden = Boolean(query);
  results.hidden = !query;
  results.replaceChildren();
  if (!query) return;
  const status = document.createElement('p');
  status.textContent = 'Searching…';
  results.append(status);
  try {
    index ??= fetch('/search-index.json').then(response => {
      if (!response.ok) throw new Error('Search index unavailable');
      return response.json();
    }).catch(error => { index = undefined; throw error; });
    const pages = await index;
    if (query !== search.value.trim()) return;
    const words = normalize(query).split(/\s+/);
    const matches = pages.flatMap(page => {
      const title = normalize(page.title);
      const body = normalize(page.body);
      const candidates = page.headings.filter(heading => words.every(word => normalize(heading.title).includes(word)));
      const score = words.reduce((sum, word) => sum + (title.includes(word) ? 5 : body.includes(word) ? 1 : 0), 0);
      return [
        ...(words.every(word => title.includes(word) || body.includes(word)) ? [{ label: page.title, href: page.url, score }] : []),
        ...candidates.filter(heading => heading.id !== normalize(page.title).replace(/[^a-z0-9]+/g, '-')).map(heading => ({
          label: heading.title + ' · ' + page.title, href: page.url + '#' + heading.id, score: words.length * 3
        }))
      ];
    }).sort((a, b) => b.score - a.score).slice(0, 18);
    status.textContent = matches.length ? matches.length + ' matching results' : 'No matching notes.';
    for (const match of matches) {
      const link = document.createElement('a');
      link.href = match.href;
      link.textContent = match.label;
      results.append(link);
    }
  } catch {
    if (query === search.value.trim()) status.textContent = 'Search is unavailable. Use the topic list.';
    navigation.hidden = false;
  }
});

