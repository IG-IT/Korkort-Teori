'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ROOT = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const questions = JSON.parse(JSON.stringify(vm.runInNewContext(read('questions.js') + '; QUESTIONS')));
const parking = questions.filter(q => q.topic === 'Parkering');

test('question bank has unique IDs and complete, sourced parking questions', () => {
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
  assert.equal(parking.length, 40);
  assert.equal(parking.filter(q => q.image).length, 36);
  for (const q of questions) {
    assert(Number.isInteger(q.id));
    assert.equal(q.options.length, new Set(q.options).size, `duplicate choices: ${q.id}`);
    assert(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length);
  }
  for (const q of parking) {
    assert(q.question && q.explanation && q.licenses.length);
    assert(q.sources.length && /^\d{4}-\d{2}-\d{2}$/.test(q.checkedAt));
    for (const s of q.sources) {
      assert(['www.transportstyrelsen.se', 'www.riksdagen.se'].includes(new URL(s.url).hostname));
      assert(s.title);
    }
  }
});

test('time and direction examples retain their reviewed answers and exact sign variants', () => {
  const expected = new Map([
    [806, ['Den bortre gränsen i färdriktningen', 'e23-1.png']],
    [814, ['10.30', 't17-1.png']],
    [815, ['08.00', 't17-1.png']],
    [816, ['12.30', 't17-1.png']],
    [820, ['(8–14) inom parentes', 'e19-1.png']],
    [821, ['Den röda raden 8–13', 'e19-1.png']],
    [822, ['(8–14) inom parentes', 'e19-1.png']],
    [823, ['12.15', 'e19-1.png']],
    [828, ['Sidan med jämna adressnummer', 'c38-1.png']],
    [830, ['Det skyltade förbudets sträcka slutar här', 't11-8.png']],
    [832, ['Parkeringstillåtelsen gäller åt höger från märket', 't11-5.png']]
  ]);
  for (const [id, [answer, file]] of expected) {
    const q = questions.find(q => q.id === id);
    assert.equal(q.options[q.answer], answer, `question ${id}`);
    assert(q.image.includes(file), `sign variant for ${id}`);
  }
});

function appContext() {
  const feedback = { innerHTML: '' };
  const app = {
    html: '',
    set innerHTML(value) { this.html = value; feedback.innerHTML = ''; },
    get innerHTML() { return this.html; },
    querySelector: () => ({ focus() {} })
  };
  const ctx = vm.createContext({
    console, URL, Date,
    document: {
      getElementById: id => id === 'app' ? app : id === 'feedback' ? feedback : null,
      querySelectorAll: () => [], addEventListener() {},
      documentElement: { dataset: {} }, body: { classList: { toggle() {} } }
    },
    localStorage: { getItem: () => null, setItem() {} }, navigator: {},
    setInterval() {}, setTimeout() {}, clearTimeout() {}, addEventListener() {}, scrollTo() {},
    requestAnimationFrame: fn => fn()
  });
  vm.runInContext(read('questions.js') + '\n' + read('app.js'), ctx);
  return { ctx, app, feedback, run: script => vm.runInContext(script, ctx) };
}

test('parking entry starts 20 eligible questions for each licence and preserves active-session cancellation', async () => {
  const ui = appContext();
  assert.match(ui.app.innerHTML, /onclick="trainParking\(\)"/);
  for (const licence of ['A', 'B']) {
    ui.run(`state.session = null; state.licenses = ['${licence}'];`);
    await ui.run('trainParking()');
    const ids = ui.run('state.session.ids');
    assert.equal(ids.length, 20);
    assert.equal(new Set(ids).size, 20);
    for (const id of ids) {
      const q = questions.find(q => q.id === id);
      assert.equal(q.topic, 'Parkering');
      assert(q.licenses.includes(licence));
    }
  }
  const session = ui.run('state.session');
  ui.run('ask = async () => false');
  await ui.run('trainParking()');
  assert.equal(ui.run('state.session'), session);
});

test('sources appear after a practice answer, remain hidden in an exam, and appear in wrong-answer review', async () => {
  const ui = appContext();
  await ui.run("start('Parkering', [800], true)");
  assert.equal(ui.feedback.innerHTML, '');
  assert.doesNotMatch(ui.app.innerHTML, /Källor och regler/);
  ui.run('answer(bank.get(800).answer)');
  assert.match(ui.feedback.innerHTML, /Källor och regler/);
  assert.match(ui.feedback.innerHTML, /transportstyrelsen\.se/);
  await ui.run("start('Prov', [800], true, {lic: 'B'})");
  ui.run('answer((bank.get(800).answer + 1) % 3)');
  assert.equal(ui.feedback.innerHTML, '');
  assert.doesNotMatch(ui.app.innerHTML, /Källor och regler/);
  ui.run('finish()');
  assert.match(ui.app.innerHTML, /Källor och regler/);
});

test('both exam pools remain 70 unique eligible questions after expansion', () => {
  const ui = appContext();
  for (const lic of ['A', 'B']) {
    const ids = ui.run(`examIds('${lic}')`);
    assert.equal(ids.length, 70);
    assert.equal(new Set(ids).size, 70);
    for (const id of ids) assert(questions.find(q => q.id === id).licenses.includes(lic));
  }
});

test('all question images are valid local PNGs precached and served offline under a subdirectory', async () => {
  const listeners = {}, stored = new Map();
  const origin = 'https://example.test', scope = origin + '/korkort/';
  const cache = {
    async addAll(requests) {
      for (const req of requests) {
        const local = req.url === './' ? 'index.html' : req.url;
        stored.set(new URL(req.url, scope).href, fs.readFileSync(path.join(ROOT, local)));
      }
    },
    async match(req) { return stored.get(new URL(typeof req === 'string' ? req : req.url, scope).href); }
  };
  vm.runInNewContext(read('sw.js'), {
    self: { addEventListener: (type, fn) => { listeners[type] = fn; }, location: { origin } },
    caches: { open: async () => cache, has: async () => false }, URL,
    Request: class { constructor(url) { this.url = url; } },
    fetch() { throw new Error('Unexpected network request while offline'); }
  });
  let install;
  listeners.install({ waitUntil: p => { install = p; } });
  await install;
  const files = new Set(questions.flatMap(q => [...(q.image || '').matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1])));
  for (const file of files) {
    assert.match(file, /^assets\/road-signs\/[a-z\d-]+\.png$/);
    let result;
    listeners.fetch({ request: { url: scope + file, method: 'GET', mode: 'cors' }, respondWith: p => { result = p; } });
    const bytes = await result;
    assert(bytes?.length > 24, file);
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', file);
    assert(bytes.readUInt32BE(16) > 0 && bytes.readUInt32BE(20) > 0, file);
  }
});
