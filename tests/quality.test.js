'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ROOT = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const questions = JSON.parse(JSON.stringify(vm.runInNewContext(read('questions.js') + '; QUESTIONS')));

test('every wrong option has a short explanation and the correct option has none', () => {
  for (const q of questions) {
    assert(Array.isArray(q.why), `why missing: ${q.id}`);
    assert.equal(q.why.length, q.options.length, `why length: ${q.id}`);
    q.why.forEach((note, i) => {
      if (i === q.answer) assert.equal(note, null, `correct option has note: ${q.id}`);
      else assert(typeof note === 'string' && note.length >= 10 && note.length <= 200, `bad note ${q.id}/${i}`);
    });
    assert(q.explanation && q.explanation.length > 5, `explanation: ${q.id}`);
  }
});

test('reviewed corrections stay in place', () => {
  const q = id => questions.find(x => x.id === id);
  assert.equal(q(475).options[q(475).answer], 'Nej, parkering är förbjuden på mötesplats');
  assert(!/stanna eller parkera/.test(q(420).explanation));
  assert.equal(q(421).options[q(421).answer], 'Återvändsväg');
  assert(!q(454).options.some(o => /fullt av långsamma/.test(o)));
  assert.equal(q(449).options[q(449).answer], '80 km/h');
});

function appContext() {
  const feedback = { innerHTML: '' };
  const dialog = { hidden: true, innerHTML: '', querySelector: () => null };
  const app = { html: '', set innerHTML(v) { this.html = v; }, get innerHTML() { return this.html; }, querySelector: () => ({ focus() {} }) };
  const ctx = vm.createContext({
    console, URL, Date,
    document: {
      getElementById: id => id === 'app' ? app : id === 'feedback' ? feedback : null,
      querySelectorAll: () => [], addEventListener() {}, removeEventListener() {},
      documentElement: { dataset: {} }, body: { classList: { toggle() {} } }
    },
    localStorage: { getItem: () => null, setItem() {} }, navigator: {},
    setInterval() {}, setTimeout() {}, clearTimeout() {}, addEventListener() {}, scrollTo() {},
    requestAnimationFrame: fn => fn()
  });
  vm.runInContext(read('questions.js') + '\n' + read('app.js'), ctx);
  return { app, feedback, run: s => vm.runInContext(s, ctx) };
}

test('a wrong answer in training shows why it is wrong, the rule and a report button', async () => {
  const ui = appContext();
  await ui.run("start('Test', [1], true)");
  assert.match(ui.app.innerHTML, /onclick="report\(1\)"/);
  ui.run('answer(0)');
  assert.match(ui.feedback.innerHTML, /Därför stämmer inte/);
  assert.match(ui.feedback.innerHTML, /stopplikt kräver att hjulen står helt still/);
  assert.match(ui.feedback.innerHTML, /Regeln:/);
});

test('report text includes the question number and hides the answer during an exam', async () => {
  const ui = appContext();
  const q = 'bank.get(1)';
  const open = ui.run(`reportText(${q}, 'Annat', 'test', 0, true)`);
  assert.match(open, /^Fråga 1 /);
  assert.match(open, /\[markerat rätt\]/);
  assert.match(open, /\[mitt svar\]/);
  const hidden = ui.run(`reportText(${q}, 'Annat', '', 0, false)`);
  assert.doesNotMatch(hidden, /markerat rätt/);
});
