import { readFile, writeFile, mkdir, readdir, copyFile, cp } from 'node:fs/promises';
import { join } from 'node:path';
import MarkdownIt from 'markdown-it';
import katex from 'katex';

const md = new MarkdownIt({ html: false });
const input = 'notes';
const out = 'dist';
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
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').replace(/^> \[!(question|tip)\] (.+)$/gm, '> **$2**');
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
  const url = title === 'START HERE' ? '/' : '/notes/' + slug(title) + '/';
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

const navLink = (note, active) => '<a href="' + note.url + '"' + (note === active ? ' aria-current="page"' : '') + '>' + escape(note.label) + '</a>';
function sidebar(active) {
  return navLink(courseHome, active) + '<a href="/labs/">Probability Lab</a>' + lessons.map(lesson => {
    const topics = topicsByLesson.get(lesson.title);
    const isOpen = active === lesson || topics.includes(active);
    return '<details' + (isOpen ? ' open' : '') + '><summary>' + escape(lesson.label) + '</summary><ul><li>' +
      '<a href="' + lesson.url + '"' + (lesson === active ? ' aria-current="page"' : '') + '>Lesson overview</a></li>' +
      topics.map(topic => '<li>' + navLink(topic, active) + '</li>').join('') + '</ul></details>';
  }).join('');
}

function shell(title, content, active) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + escape(title) + ' · SC2500</title><link rel="stylesheet" href="/assets/katex.min.css"><link rel="stylesheet" href="/site.css"><script src="/site.js" defer></script></head>' +
    '<body><a class="skip" href="#main">Skip to content</a><header class="site-head"><a href="/" class="brand"><span>SC2500</span> Lecture Notes</a>' +
    '<button type="button" id="nav-toggle" aria-expanded="false" aria-controls="sidebar">Topics</button></header>' +
    '<div class="layout"><aside id="sidebar"><label for="search">Search notes</label><input type="search" id="search" placeholder="Find a concept" autocomplete="off">' +
    '<div id="results" hidden aria-live="polite"></div><nav aria-label="Course topics">' + sidebar(active) + '</nav></aside>' +
    '<main id="main">' + content + '</main></div></body></html>';
}

await mkdir(join(out, 'assets'), { recursive: true });
await cp('labs', join(out, 'labs'), { recursive: true });
for (const asset of assets) await copyFile(join(input, 'assets', asset), join(out, 'assets', asset));
const katexDist = join('node_modules', 'katex', 'dist');
await copyFile(join('node_modules', 'katex', 'LICENSE'), join(out, 'assets', 'katex-license.txt'));
await copyFile(join(katexDist, 'katex.min.css'), join(out, 'assets', 'katex.min.css'));
await mkdir(join(out, 'assets', 'fonts'), { recursive: true });
for (const font of await readdir(join(katexDist, 'fonts'))) await copyFile(join(katexDist, 'fonts', font), join(out, 'assets', 'fonts', font));
for (const file of ['site.css', 'site.js']) await copyFile(file, join(out, file));
for (const note of all) {
  const folder = join(out, note.url.slice(1));
  await mkdir(folder, { recursive: true });
  const html = md.renderer.render(note.tokens, md.options, {});
  await writeFile(join(folder, 'index.html'), shell(note.label, '<article>' + html + '</article>', note));
}
await writeFile(join(out, '404.html'), shell('Page not found', '<h1>Page not found</h1><p><a href="/">Return to Start Here</a>.</p>'));
await writeFile(join(out, 'search.json'), JSON.stringify(all.map(note => ({
  title: note.label, url: note.url,
  headings: [...note.headings].map(([title, id]) => ({ title, id })),
  body: note.body.replace(/\$\$[\s\S]*?\$\$/g, ' ').replace(/\$[^$\n]*\$/g, ' ').replace(/\[\[([^|\]\n]+\|)?([^\]\n]+)\]\]/g, '$2')
}))));
console.log('Built ' + notes.size + ' pages and rendered ' + equations.inline + ' inline and ' + equations.display + ' display equations.');

