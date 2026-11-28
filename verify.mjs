import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { parse } from 'node-html-parser';

const root = 'dist';
async function walk(path) {
  return (await Promise.all((await readdir(path, { withFileTypes: true })).map(item => {
    const next = join(path, item.name);
    return item.isDirectory() ? walk(next) : next;
  }))).flat();
}
const files = await walk(root);
const pages = files.filter(path => path.endsWith('.html'));
const docs = new Map(await Promise.all(pages.map(async path => [path, parse(await readFile(path, 'utf8'))])));
const diagrams = new Set();
let links = 0;
let fragments = 0;
let math = 0;
for (const [path, document] of docs) {
  assert.equal(document.querySelectorAll('h1').length, 1, path);
  const ids = document.querySelectorAll('[id]').map(node => node.id);
  assert.equal(ids.length, new Set(ids).size, path);
  const article = document.querySelector('article');
  assert.ok(!article?.text.includes('[['), path);
  math += document.querySelectorAll('.katex').length;
  for (const node of document.querySelectorAll('a[href],img[src],link[href],script[src]')) {
    const url = node.getAttribute('href') ?? node.getAttribute('src');
    const pagePath = '/' + path.slice(root.length + 1).replaceAll('\\', '/');
    const destination = new URL(url, new URL(pagePath, 'https://sc2500.invalid'));
    assert.equal(destination.origin, 'https://sc2500.invalid', path + ' ' + url);
    const pathname = decodeURIComponent(destination.pathname);
    const fragment = decodeURIComponent(destination.hash.slice(1));
    const target = join(root, pathname, pathname.endsWith('/') ? 'index.html' : '');
    assert.ok((await stat(target)).isFile(), path + ' ' + url);
    if (fragment) {
      assert.ok(docs.get(target)?.querySelector('#' + fragment), path + ' ' + url);
      fragments++;
    }
    if (node.tagName === 'IMG') {
      assert.equal(await readFile(target, 'utf8'), await readFile(join('notes', pathname), 'utf8'));
      diagrams.add(target);
    }
    links++;
  }
}
assert.equal(pages.length, 49);
assert.deepEqual(docs.get(join(root, 'index.html')).querySelectorAll('.course-tile')
  .map(tile => tile.getAttribute('href')).sort(), ['/sc1302/', '/sc2500/']);
assert.equal(docs.get(join(root, 'sc2500', 'index.html')).querySelector('.breadcrumb a').getAttribute('href'), '/');
assert.ok(docs.get(join(root, 'sc2500', 'labs', 'index.html')));
assert.equal(diagrams.size, 25);
assert.ok(math > 100);
const index = JSON.parse(await readFile(join(root, 'sc2500', 'search.json'), 'utf8'));
assert.equal(index.length, 41);
for (const note of index) {
  const document = docs.get(join(root, note.url, 'index.html'));
  assert.ok(document, note.url);
  for (const heading of note.headings) assert.ok(document.querySelector('#' + heading.id), note.url + '#' + heading.id);
}
console.log('Verified ' + pages.length + ' HTML pages, ' + links + ' local references, ' + fragments + ' fragment references, ' + diagrams.size + ' diagrams, and ' + math + ' rendered equations.');

