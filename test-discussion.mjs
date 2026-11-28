import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const base = 'http://127.0.0.1:8791';
const staticBase = 'http://127.0.0.1:8792';
const api = '/api/comments/';
const nonce = randomUUID();
const malicious = '<img src=x onerror=alert(1)> ' + nonce;
const reply = 'Course isolation ' + nonce;
const get = async (origin, course) => (await fetch(origin + api + course, {headers: {'X-Test-Client': 'reader'}}));
const post = async (course, input, origin = base) => fetch(base + api + course, {
  method: 'POST',
  headers: {'Content-Type': 'application/json', Origin: origin, 'X-Test-Client': 'author'},
  body: JSON.stringify(input)
});
const read = async course => (await (await get(base, course)).json()).comments;
function sql(query) {
  execFileSync(process.execPath, ['node_modules/wrangler/bin/wrangler.js', 'd1', 'execute', 'COMMENTS_DB',
    '--local', '--config', 'wrangler.d1.local.jsonc', '--command', query], {stdio: 'pipe'});
}
function mockElement() {
  return {children: [], handlers: {}, hidden: true, textContent: '', append(...children) {this.children.push(...children);},
    addEventListener(type, handler) {this.handlers[type] = handler;}};
}
async function runUI(url) {
  const fields = ['form','ol','.discussion-availability','[role="status"]','.discussion-empty'];
  const view = Object.fromEntries(fields.map(field => [field, mockElement()]));
  const submit = mockElement();
  view.form.querySelector = () => submit;
  const section = {dataset: {discussion: 'sc2500'}, querySelector: key => view[key]};
  const document = {querySelector: () => section, createElement: mockElement};
  await runInNewContext(readFileSync('dist/comments.js', 'utf8'), {document, fetch: path => fetch(url + path)});
  return view;
}
try {
  assert.equal((await post('unknown', {body: reply})).status, 404);
  assert.equal((await post('sc2500', {body: reply}, 'https://unrelated.example')).status, 403);
  assert.equal((await post('sc2500', {body: 'x'.repeat(1201)})).status, 400);
  assert.equal((await post('sc2500', {body: 'x'.repeat(9000)})).status, 413);
  assert.equal((await post('sc2500', {body: reply, website: 'bot'})).status, 400);
  const sent = await post('sc2500', {body: malicious, name: '<b>reader</b>'});
  assert.equal(sent.status, 202);
  assert.deepEqual(await sent.json(), {status: 'pending'});
  assert.ok(!(await read('sc2500')).some(comment => comment.body === malicious));
  assert.equal((await post('sc2500', {body: malicious})).status, 429);
  assert.equal((await post('sc1302', {body: reply})).status, 202);
  sql("UPDATE comments SET status='approved' WHERE instr(body, '" + nonce + "') > 0");
  const approved = (await read('sc2500')).find(comment => comment.body === malicious);
  assert.equal(approved?.name, '<b>reader</b>');
  assert.ok(!(await read('sc2500')).some(comment => comment.body === reply));
  assert.ok((await read('sc1302')).some(comment => comment.body === reply));
  assert.ok(!(await read('sc1302')).some(comment => comment.body === malicious));
  const rendered = await runUI(base);
  const row = rendered.ol.children.find(item => item.children[1].textContent === malicious);
  assert.equal(row?.children[0].textContent, '<b>reader</b>');
  assert.equal(row?.children[1].children.length, 0);
  assert.equal(rendered.form.hidden, false);
  const unavailable = await runUI(staticBase);
  assert.equal(unavailable.form.hidden, true);
  assert.match(unavailable['.discussion-availability'].textContent, /unavailable/);
  for (const origin of [base, staticBase]) {
    const sc2500 = await (await fetch(origin + '/sc2500/')).text();
    const sc1302 = await (await fetch(origin + '/sc1302/')).text();
    assert.match(sc2500, /Semester 2 AY2025\/26.*Monday tutorial.*Wednesday in-person lecture.*Three online multiple-choice quizzes.*One final exam/s);
    assert.match(sc1302, /Two essays.*One quiz with multiple-choice and true\/false questions\. True\/false answers require explanations\./s);
    assert.doesNotMatch(sc1302, /Semester 2 AY2025\/26/);
    assert.match(sc1302, /<form hidden>/);
    assert.equal((await fetch(origin + '/sc2500/labs/')).status, 200);
    assert.equal((await fetch(origin + '/assets/fig-normal.svg')).status, 200);
    assert.equal((await fetch(origin + '/labs/', {redirect: 'manual'})).status, 301);
  }
  console.log('Verified local D1 moderation, cross-client reads, course isolation, inert markup, input limits, static fallback, and preserved routes.');
} finally {
  sql("DELETE FROM comments WHERE instr(body, '" + nonce + "') > 0");
}
