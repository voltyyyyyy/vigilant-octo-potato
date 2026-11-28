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

const navLink = (note, active) => '<a href="' + note.url + '"' + (note === active ? ' aria-current="page"' : '') + '>' + escape(note.label) + '</a>';
function sidebar(active) {
  return navLink(courseHome, active) + '<a href="' + labHref + '">Probability Lab</a>' + lessons.map(lesson => {
    const topics = topicsByLesson.get(lesson.title);
    const isOpen = active === lesson || topics.includes(active);
    return '<details' + (isOpen ? ' open' : '') + '><summary>' + escape(lesson.label) + '</summary><ul><li>' +
      '<a href="' + lesson.url + '"' + (lesson === active ? ' aria-current="page"' : '') + '>Lesson overview</a></li>' +
      topics.map(topic => '<li>' + navLink(topic, active) + '</li>').join('') + '</ul></details>';
  }).join('');
}


function pageHead(title, scripts = '', math = false) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + escape(title) + '</title><link rel="stylesheet" href="/site.css">' +
    (math ? '<link rel="stylesheet" href="/assets/katex.min.css">' : '') + scripts + '</head>';
}
const portalBrand = '<a href="/" class="brand"><span>TAISP</span> Notes</a>';
const skipLink = '<a class="skip" href="#main">Skip to content</a>';

function courseShell(title, content, active) {
  const crumbs = '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Courses</a><span aria-hidden="true">/</span>' +
    (active === courseHome ? '<span aria-current="page">' + sc2500.code + '</span>' :
      '<a href="' + sc2500.href + '">' + sc2500.code + '</a><span aria-hidden="true">/</span><span aria-current="page">' + escape(title) + '</span>') + '</nav>';
  return pageHead(title + ' · ' + sc2500.code + ' · TAISP Notes', '<script src="/site.js" defer></script>', true) +
    '<body class="course-page">' + skipLink + '<header class="site-head">' + portalBrand +
    '<div class="header-actions"><a href="' + sc2500.href + '" class="course-jump">' + sc2500.code + '</a>' +
    '<button type="button" id="nav-toggle" aria-expanded="false" aria-controls="sidebar">Topics</button></div></header>' +
    '<div class="layout"><aside id="sidebar"><label for="search">Search ' + sc2500.code + '</label><input type="search" id="search" placeholder="Find a concept" autocomplete="off">' +
    '<div id="results" hidden aria-live="polite"></div><nav aria-label="Course topics">' + sidebar(active) + '</nav></aside>' +
    '<main id="main">' + crumbs + content + '</main></div></body></html>';
}

function portalShell(title, content, scripts = '', math = false) {
  return pageHead(title + ' · TAISP Notes', scripts, math) + '<body class="portal">' + skipLink +
    '<header class="site-head">' + portalBrand + '</header><main id="main" class="portal-main">' +
    content + '</main><footer class="portal-foot">' + programme + '</footer></body></html>';
}

function courseIndex() {
  const cards = courses.map(course => '<li><a class="course-tile" href="' + course.href +
    '"><span class="course-code">' + escape(course.code) + '</span><h3>' + escape(course.name) +
    '</h3><p>' + escape(course.description) + '</p><span class="tile-action">Open course <span aria-hidden="true">↗</span></span></a></li>').join('');
  return portalShell('Courses', '<section class="portal-hero"><p class="programme">' + programme +
    '</p><h1>TAISP Notes</h1><p>Lecture notes, worked examples, and interactive experiments.</p></section>' +
    '<section aria-labelledby="courses"><h2 id="courses">Courses</h2><ul class="course-grid">' + cards + '</ul></section>',
    '<script src="/portal.js" defer></script>');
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
await copyFile('_redirects', join(out, '_redirects'));
for (const asset of assets) await copyFile(join(input, 'assets', asset), join(out, 'assets', asset));
const katexDist = join('node_modules', 'katex', 'dist');
await copyFile(join('node_modules', 'katex', 'LICENSE'), join(out, 'assets', 'katex-license.txt'));
await copyFile(join(katexDist, 'katex.min.css'), join(out, 'assets', 'katex.min.css'));
await mkdir(join(out, 'assets', 'fonts'), { recursive: true });
for (const font of await readdir(join(katexDist, 'fonts'))) await copyFile(join(katexDist, 'fonts', font), join(out, 'assets', 'fonts', font));
for (const file of ['site.css', 'site.js', 'portal.js']) await copyFile(file, join(out, file));
for (const note of all) {
  const folder = join(out, note.url.slice(1));
  await mkdir(folder, { recursive: true });
  const html = md.renderer.render(note.tokens, md.options, {});
  await writeFile(join(folder, 'index.html'), courseShell(note.label, '<article>' + html + '</article>', note));
}

const ethicsTitles = [
  'Metaethics',
  'Consequentialism and utilitarianism',
  'Agent-neutral and agent-relative reasons',
  'Deontology'
];
const ethicsUrl = title => sc1302.href + slug(title) + '/';
const ethicsTopics = ethicsTitles.map(title => '<li><a href="' + ethicsUrl(title) + '">' + escape(title) + '</a></li>').join('');
const ethicsBreadcrumb = title => '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Courses</a><span aria-hidden="true">/</span>' +
  (title ? '<a href="' + sc1302.href + '">SC1302 Ethics</a><span aria-hidden="true">/</span><span aria-current="page">' + escape(title) + '</span>' : '<span aria-current="page">SC1302 Ethics</span>') + '</nav>';

await mkdir(join(out, 'sc1302'), { recursive: true });
await writeFile(join(out, 'sc1302', 'index.html'), portalShell('SC1302 Ethics', ethicsBreadcrumb() +
  '<article><h1>SC1302 Ethics</h1><p>What do moral judgments say, what makes an action right, and how do consequences, relationships, and duties shape our reasons?</p>' +
  '<nav aria-label="Ethics contents"><h2>Contents</h2><ol>' + ethicsTopics + '</ol></nav>' +
  '<h2>Review prompts</h2><ul><li>How do error theory and non-cognitivism differ on truth and falsity?</li>' +
  '<li>How do concerns about measurement and trust challenge utilitarianism?</li>' +
  '<li>How do the universalizability test and the principle of humanity apply to a proposed action?</li>' +
  '<li>What makes a threshold hard to justify in non-absolute deontology?</li></ul></article>'));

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
      headings.push('<li><a href="#' + id + '">' + escape(label.replace(/\*\*/g, '')) + '</a></li>');
    }
  }
  const html = md.renderer.render(tokens, md.options, {});
  const contents = headings.length ? '<details class="ethics-contents"><summary>On this page</summary><ul>' + headings.join('') + '</ul></details>' : '';
  const page = html.replace('</h1>', '</h1>' + contents);
  await writeFile(join(folder, 'index.html'), portalShell(title + ' · SC1302 Ethics', ethicsBreadcrumb(title) +
    '<article>' + page + '<p><a href="' + sc1302.href + '">Return to SC1302 contents</a></p></article>', '', true));
}

await writeFile(join(out, 'index.html'), courseIndex());
await writeFile(join(out, '404.html'), portalShell('Page not found', '<h1>Page not found</h1><p><a href="/">Return to TAISP Notes courses</a>.</p>'));
await writeFile(join(out, sc2500.href.slice(1), 'search.json'), JSON.stringify(all.map(note => ({
  title: note.label, url: note.url,
  headings: [...note.headings].map(([title, id]) => ({ title, id })),
  body: note.body.replace(/\$\$[\s\S]*?\$\$/g, ' ').replace(/\$[^$\n]*\$/g, ' ').replace(/\[\[([^|\]\n]+\|)?([^\]\n]+)\]\]/g, '$2')
}))));
console.log('Built ' + notes.size + ' pages and rendered ' + equations.inline + ' inline and ' + equations.display + ' display equations.');

