'use strict';
// Körkort Teori B – v3
const KEY = 'korkort-v1'; // behåll nyckeln så att gammal historik finns kvar
const app = document.getElementById('app');
const EXAM = { total: 70, unscored: 5, pass: 52, seconds: 3000 };
// Ungefärlig fördelning per ämne (summa 70). Saknas frågor fylls resten slumpmässigt.
const EXAM_QUOTA = {
  'Trafikregler': 15, 'Vägmärken': 10, 'Trafiksituationer': 8, 'Trafiksäkerhet': 15,
  'Personliga förutsättningar': 8, 'Miljö': 6, 'Fordonskännedom': 8
};
const INTERVALS = [1, 3, 7, 14, 30, 60]; // dagar per nivå
const RECENT_MAX = 30, HISTORY_MAX = 500;

const bank = new Map(QUESTIONS.map(q => [q.id, q]));
const CATS = [...new Set(QUESTIONS.map(q => q.category))];
const LIC_NAME = { A: 'Motorcykel', B: 'Personbil' };
const licOf = q => Array.isArray(q.licenses) && q.licenses.length ? q.licenses : ['A', 'B'];
let poolCache = { key: null, list: [] };
// Frågorna som gäller för de valda behörigheterna
function pool() {
  const key = state.licenses.join();
  if (poolCache.key !== key) poolCache = { key, list: QUESTIONS.filter(q => licOf(q).some(l => state.licenses.includes(l))) };
  return poolCache.list;
}
const inPool = id => { const q = bank.get(id); return !!q && licOf(q).some(l => state.licenses.includes(l)); };

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const day = () => new Date().toLocaleDateString('sv-SE');
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const duration = s => `${Math.floor(s / 60)} min ${Math.floor(s % 60)} s`;
const clockText = s => { const r = Math.max(0, Math.ceil(EXAM.seconds - s.seconds)); return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')} kvar`; };

// ---------- state ----------
const fresh = () => ({ days: {}, seen: [], history: [], mistakes: [], favorites: [], session: null, time: {}, theme: 'auto', mastery: {}, goal: 20, recent: {}, licenses: ['B'] });

function normalize(x) {
  const arr = v => Array.isArray(v) ? v : [];
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const s = { ...fresh(), ...obj(x) };
  s.seen = arr(s.seen).filter(id => bank.has(id));
  s.mistakes = arr(s.mistakes).filter(id => bank.has(id));
  s.favorites = arr(s.favorites).filter(id => bank.has(id));
  s.days = obj(s.days); s.time = obj(s.time); s.mastery = obj(s.mastery); s.recent = obj(s.recent);
  s.history = arr(s.history).filter(h => h && typeof h === 'object').map(h => ({
    mode: String(h.mode ?? ''), date: String(h.date ?? ''),
    right: Number(h.right) || 0, total: Number(h.total) || 0, seconds: Number(h.seconds) || 0,
    ...(h.lic === 'A' || h.lic === 'B' ? { lic: h.lic } : {})
  })).slice(-HISTORY_MAX);
  s.licenses = ['A', 'B'].filter(l => arr(s.licenses).includes(l));
  if (!s.licenses.length) s.licenses = ['B'];
  if (![5, 10, 20].includes(s.goal)) s.goal = 20;
  if (!['auto', 'light', 'dark'].includes(s.theme)) s.theme = 'auto';
  const ss = s.session;
  if (!ss || typeof ss !== 'object' || !Array.isArray(ss.ids) || !ss.ids.length || ss.ids.some(id => !bank.has(id))) s.session = null;
  else {
    ss.mode = String(ss.mode ?? 'Pass'); ss.date = String(ss.date ?? day());
    if (ss.lic !== 'A' && ss.lic !== 'B') delete ss.lic;
    ss.answers = obj(ss.answers); ss.orders = obj(ss.orders);
    ss.unscored = arr(ss.unscored); ss.flags = arr(ss.flags);
    ss.seconds = Number(ss.seconds) || 0;
    ss.index = Math.min(Math.max(0, Number(ss.index) || 0), ss.ids.length - 1);
  }
  return s;
}

let state;
try { state = normalize(JSON.parse(localStorage.getItem(KEY))); } catch { state = fresh(); }

let dirty = false;
function save() {
  dirty = false;
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch { if (!save.warned) { save.warned = true; toast('Kunde inte spara lokalt – framsteg kan försvinna.'); } }
}
const saveLater = () => { dirty = true; };
setInterval(() => { if (dirty) save(); }, 10000);
addEventListener('pagehide', () => { if (dirty) save(); });

// ---------- timer ----------
let view = 'home', lastTick = Date.now(), activity = Date.now();
['pointerdown', 'keydown', 'touchstart'].forEach(e => document.addEventListener(e, () => { activity = Date.now(); }, { passive: true }));
document.addEventListener('visibilitychange', () => { lastTick = Date.now(); if (document.hidden && dirty) save(); });

function tick() {
  const now = Date.now(), delta = Math.min(5, Math.max(0, (now - lastTick) / 1000));
  lastTick = now;
  const s = state.session;
  if (!s || document.hidden) return;
  const exam = s.mode === 'Prov';
  // Provet räknas hela tiden sidan syns (även på startsidan). Träning bara i frågevyn vid aktivitet.
  if (!(exam || (view === 'quiz' && now - activity < 90000))) return;
  s.seconds += delta;
  state.time[day()] = (state.time[day()] || 0) + delta;
  saveLater();
  if (exam) {
    const el = document.getElementById('clock');
    if (el) el.textContent = clockText(s);
    if (s.seconds >= EXAM.seconds) { finish(); toast('Tiden är slut. Provet har lämnats in.'); }
  }
}
setInterval(tick, 1000);

// ---------- UI helpers ----------
function theme() {
  document.documentElement.dataset.theme = state.theme;
  const l = document.getElementById('lic-label');
  if (l) l.textContent = `BEHÖRIGHET ${state.licenses.join(' + ')} · STUDIEAPP`;
}

// ---------- behörighet ----------
function licPicker(inline) {
  const b = l => `<button class="chip" aria-pressed="${state.licenses.includes(l)}" onclick="toggleLic('${l}')">${l} · ${LIC_NAME[l]}</button>`;
  return `<${inline ? 'div' : 'section class="panel lic"'}><small>JAG TRÄNAR FÖR</small><div class="row">${b('B')}${b('A')}</div>
    <small>Välj en eller båda. Gemensamma frågor räknas för båda.</small></${inline ? 'div' : 'section'}>`;
}
function toggleLic(l) {
  const on = state.licenses.includes(l);
  if (on && state.licenses.length === 1) return toast('Minst en behörighet måste vara vald.');
  state.licenses = ['A', 'B'].filter(x => x === l ? !on : state.licenses.includes(x));
  save(); theme();
  view === 'settings' ? settings() : home();
}
const licTag = q => { const L = licOf(q); return L.length === 1 && state.licenses.length > 1 ? ` · ${L[0] === 'A' ? 'MC' : 'Bil'}` : ''; };
function startExam(l) { start('Prov', examIds(l), false, { lic: l }); }

function setView(v) {
  const changed = v !== view;
  view = v;
  document.body.classList.toggle('in-quiz', v === 'quiz');
  document.querySelectorAll('nav button').forEach(b => b.dataset.view === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if (changed) scrollTo(0, 0);
}

function toast(msg, action) {
  const t = document.getElementById('toast');
  if (!t) return console.log(msg);
  t.innerHTML = `<span>${esc(msg)}</span>`;
  if (action) { const b = document.createElement('button'); b.textContent = action.label; b.onclick = action.run; t.append(b); }
  t.hidden = false;
  clearTimeout(toast.timer);
  if (!action) toast.timer = setTimeout(() => { t.hidden = true; }, 4500);
}

// Egna dialoger (alert/confirm fungerar inte i alla miljöer, t.ex. inbäddade vyer)
function ask(msg, okLabel = 'OK', cancelLabel = 'Avbryt') {
  return new Promise(resolve => {
    const d = document.getElementById('dialog');
    if (!d) return resolve(true);
    d.innerHTML = `<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlgtext"><p id="dlgtext">${esc(msg)}</p>
      <div class="row"><button class="primary" data-ok>${esc(okLabel)}</button>${cancelLabel ? `<button data-cancel>${esc(cancelLabel)}</button>` : ''}</div></div>`;
    d.hidden = false;
    const back = document.activeElement;
    const done = v => { d.hidden = true; d.innerHTML = ''; document.removeEventListener('keydown', key, true); back?.focus?.({ preventScroll: true }); resolve(v); };
    const key = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); done(false); } };
    document.addEventListener('keydown', key, true);
    d.querySelector('[data-ok]').onclick = () => done(true);
    const c = d.querySelector('[data-cancel]'); if (c) c.onclick = () => done(false);
    d.onclick = e => { if (e.target === d) done(false); };
    d.querySelector('[data-ok]').focus();
  });
}
const info = msg => ask(msg, 'OK', null);
const dialogOpen = () => { const d = document.getElementById('dialog'); return d && !d.hidden; };

const validOrder = (o, q) => Array.isArray(o) && o.length === q.options.length && o.every(i => Number.isInteger(i) && i >= 0 && i < q.options.length) ? o : q.options.map((_, i) => i);

function dueIds() {
  const now = Date.now();
  return pool().filter(q => state.mastery[q.id]?.due <= now)
    .sort((a, b) => state.mastery[a.id].due - state.mastery[b.id].due).map(q => q.id);
}

// ---------- svaga ämnen ----------
const MIN_ANSWERS = 5; // färre svar än så: ämnet räknas som medel
function catAccuracy(c) {
  const r = Array.isArray(state.recent[c]) ? state.recent[c] : [];
  return r.length ? r.reduce((a, b) => a + b, 0) / r.length : null;
}
// Vikt 0,5 (100 % rätt) … 2 (0 % rätt). 50 % rätt ≈ dubbelt så ofta som 90 %.
function catWeight(c) {
  const r = state.recent[c], acc = Array.isArray(r) && r.length >= MIN_ANSWERS ? catAccuracy(c) : 0.75;
  return 0.5 + (1 - acc) * 1.5;
}
function weakestCat() {
  return CATS.map(c => ({ c, n: state.recent[c]?.length || 0, acc: catAccuracy(c) }))
    .filter(x => x.n >= MIN_ANSWERS && x.acc < 0.85)
    .sort((a, b) => a.acc - b.acc)[0] || null;
}
const level = id => state.mastery[id]?.level || 0;

// Viktat urval per ämne. Inom ämnet: osedda frågor först, sedan sedda med lägst nivå.
function weightedPick(qs, count, seen) {
  const groups = new Map();
  for (const q of shuffle(qs)) { if (!groups.has(q.category)) groups.set(q.category, { unseen: [], seen: [] }); groups.get(q.category)[seen.has(q.id) ? 'seen' : 'unseen'].push(q.id); }
  const lists = new Map([...groups].map(([c, g]) => [c, [...g.unseen, ...g.seen.sort((a, b) => level(a) - level(b))]]));
  const out = [];
  while (out.length < count) {
    const cats = [...lists.keys()].filter(c => lists.get(c).length);
    if (!cats.length) break;
    const w = cats.map(catWeight), sum = w.reduce((a, b) => a + b, 0);
    let x = Math.random() * sum, i = 0;
    while (x > w[i] && i < cats.length - 1) x -= w[i++];
    out.push(lists.get(cats[i]).shift());
  }
  return out;
}

function trainWeak() {
  const w = weakestCat(); if (!w) return;
  const qs = shuffle(pool().filter(q => q.category === w.c)).sort((a, b) => level(a.id) - level(b.id));
  start(`Fokus: ${w.c}`, shuffle(qs.slice(0, 10).map(q => q.id)));
}

function examIds(lic) {
  const byCat = new Map();
  shuffle(QUESTIONS.filter(q => licOf(q).includes(lic))).forEach(q => { if (!byCat.has(q.category)) byCat.set(q.category, []); byCat.get(q.category).push(q.id); });
  const ids = [];
  for (const [cat, quota] of Object.entries(EXAM_QUOTA)) ids.push(...(byCat.get(cat) || []).splice(0, quota));
  ids.push(...shuffle([...byCat.values()].flat()).slice(0, EXAM.total - ids.length));
  return shuffle(ids).slice(0, EXAM.total);
}

// ---------- views ----------
function home() {
  setView('home');
  const d = state.days[day()], n = d?.completed?.length || 0, s = state.session, due = dueIds().length, weak = weakestCat();
  const resume = s ? `<section class="panel resume"><small>PÅGÅENDE PASS</small>
      <h2>${esc(s.mode)} · fråga ${s.index + 1} / ${s.ids.length}</h2>
      ${s.mode === 'Prov' ? `<p>${clockText(s)} · klockan går så länge appen är öppen.</p>` : ''}
      <button class="primary" onclick="quiz()">${s.mode === 'Prov' ? 'Fortsätt provet' : 'Fortsätt där du slutade'}</button></section>` : '';
  app.innerHTML = `${resume}${licPicker()}<section class="panel"><small>DIN EGEN TAKT</small><h2>Redo när du är!</h2>
    <h3>Dagens träning · ${n} / ${state.goal}</h3>
    <progress max="${state.goal}" value="${Math.min(n, state.goal)}"></progress>
    <p>${n >= state.goal ? 'Bra jobbat! Du kan vila eller träna mer.' : 'Välj hur mycket du vill träna. Varje fråga räknas.'}</p>
    <div class="choices">${[5, 10, 20].map(k => `<button onclick="daily(${k})">${k} frågor</button>`).join('')}</div>
    <small>Ingen stress. Inga krav på dagliga serier.</small></section>
    <section class="panel"><h2>Träna mer</h2>
    ${weak ? `<button class="primary" onclick="trainWeak()">Träna svagaste ämnet: ${esc(weak.c)} (${Math.round(weak.acc * 100)} %)</button>` : ''}
    ${due ? `<button class="primary" onclick="review('Repetera', dueIds().slice(0, 20))">Dags att repetera (${due})</button>` : ''}
    <button class="primary" onclick="start('Bildfrågor', shuffle(pool().filter(q => q.image).map(q => q.id)).slice(0, 10))">Bildfrågor</button>
    <button class="primary" onclick="trainParking()">Parkering · skyltar och situationer</button>
    ${state.licenses.map(l => `<button onclick="startExam('${l}')">Övningsprov ${l} · ${EXAM.total} frågor · ${EXAM.seconds / 60} min</button>`).join('')}
    <div class="row"><button onclick="review('Fel', state.mistakes)">Repetera fel (${state.mistakes.length})</button>
    <button onclick="review('Favoriter', state.favorites)">Favoriter (${state.favorites.length})</button></div>
    <div class="row"><select id="cat" aria-label="Ämne">${CATS.map((c, i) => `<option value="${i}">${esc(c)}</option>`).join('')}</select>
    <button onclick="topic(Number(document.getElementById('cat').value))">Träna ämne</button></div>
    <small>${pool().length} egna övningsfrågor · inte officiella provfrågor</small></section>`;
}

async function daily(n = 20) {
  const s = state.session;
  if (s) {
    if (s.mode === 'Dagens') return quiz();
    if (!(await ask(`Du har ett pågående pass (${s.mode}). Avsluta det utan resultat och starta dagens träning?`, 'Starta dagens träning'))) return;
    state.session = null;
  }
  const k = day();
  const d = state.days[k] || {};
  d.ids = Array.isArray(d.ids) ? d.ids : [];
  d.completed = Array.isArray(d.completed) ? d.completed : (d.done ? d.ids : []);
  state.days[k] = d;
  const pending = d.ids.filter(id => bank.has(id) && !d.completed.includes(id));
  const excluded = new Set([...d.ids, ...d.completed]);
  const need = Math.max(0, n - pending.length);
  const chosen = [];
  const add = id => { if (chosen.length < need && !chosen.includes(id) && !excluded.has(id)) chosen.push(id); };
  // Upp till hälften: frågor som är mogna för repetition (mest försenade först).
  dueIds().filter(id => !excluded.has(id)).slice(0, Math.ceil(need / 2)).forEach(add);
  // Resten: viktat mot svaga ämnen. Sedda frågor används när ett ämnes osedda är slut.
  if (pool().every(q => state.seen.includes(q.id) || excluded.has(q.id))) state.seen = state.seen.filter(id => !inPool(id)); // ny cykel
  const seen = new Set(state.seen);
  weightedPick(pool().filter(q => !excluded.has(q.id) && !chosen.includes(q.id)), need - chosen.length, seen).forEach(add);
  const ids = [...pending, ...chosen].slice(0, n);
  if (!ids.length) { save(); return info('Alla dagens frågor är klara. Vila gärna!'); }
  d.ids.push(...chosen);
  state.seen = [...new Set([...state.seen, ...chosen])];
  start('Dagens', ids, true);
}

function review(mode, ids) { ids = ids.filter(inPool); if (!ids.length) return info('Inga frågor ännu.'); start(mode, shuffle(ids)); }
function topic(i) { const c = CATS[i]; if (c) start(c, shuffle(pool().filter(q => q.category === c).map(q => q.id)).slice(0, 20)); }
function trainParking() { return start('Parkering', shuffle(pool().filter(q => q.topic === 'Parkering').map(q => q.id)).slice(0, 20)); }

function questionSources(q) {
  const sources = (q.sources || []).filter(s => /^https:\/\/www\.(transportstyrelsen|riksdagen)\.se\//.test(s.url));
  if (!sources.length) return '';
  return `<details class="question-sources"><summary>Källor och regler</summary><ul>${sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a></li>`).join('')}</ul><small>Kontrollerad ${esc(q.checkedAt || '')}. Källorna öppnas på webben.</small></details>`;
}

async function start(mode, ids, force, extra = {}) {
  ids = ids.filter(id => bank.has(id));
  if (!ids.length) return info('Inga frågor ännu.');
  if (state.session && !force && !(await ask(`Starta ett nytt pass? Det pågående passet (${state.session.mode}) avslutas utan resultat.`, 'Starta nytt pass'))) return;
  state.session = {
    mode, ids, date: day(), index: 0, answers: {}, flags: [], seconds: 0,
    orders: Object.fromEntries(ids.map(id => [id, shuffle(bank.get(id).options.map((_, i) => i))])),
    unscored: mode === 'Prov' ? shuffle(ids).slice(0, EXAM.unscored) : [], ...extra
  };
  save();
  quiz();
}

function quiz() {
  const s = state.session;
  if (!s) return home();
  setView('quiz');
  activity = Date.now();
  const q = bank.get(s.ids[s.index]), a = s.answers[q.id], exam = s.mode === 'Prov', shown = a !== undefined && !exam;
  const isLast = s.index === s.ids.length - 1;
  const options = validOrder(s.orders[q.id], q).map((i, pos) => {
    const cls = shown ? (i === q.answer ? 'correct' : i === a ? 'wrong' : '') : (a === i ? 'selected' : '');
    const mark = shown && i === q.answer ? ' ✓' : shown && i === a ? ' ✗' : '';
    return `<button class="option ${cls}" ${shown ? 'disabled' : ''} onclick="answer(${i})"><span class="key">${pos + 1}</span><span>${q.options[i]}${mark}</span></button>`;
  }).join('');
  const nextLabel = isLast ? (exam ? 'Lämna in provet' : 'Avsluta') : (exam && a === undefined ? 'Hoppa över' : 'Nästa fråga');
  app.innerHTML = `<section class="panel quiz">
    <div class="quiz-top"><small>${esc(s.mode)}${s.lic ? ' ' + s.lic : ''} · ${s.index + 1} / ${s.ids.length}</small>${exam ? `<small id="clock" class="clock">${clockText(s)}</small>` : ''}</div>
    <progress max="${s.ids.length}" value="${s.index + 1}"></progress>
    <p class="cat">${esc(q.category)}${licTag(q)}</p>
    <h2>${q.question}</h2>
    ${q.image ? `<div class="illustration">${q.image}</div>` : ''}
    <div class="options">${options}</div>
    <div id="feedback" class="feedback" role="status" aria-live="polite"></div>
    <button class="primary" ${!exam && a === undefined ? 'disabled' : ''} onclick="next()">${nextLabel}</button>
    <div class="row">
      ${exam && s.index > 0 ? '<button onclick="prev()">← Föregående</button>' : ''}
      ${exam ? `<button onclick="flag()">${s.flags.includes(q.id) ? '⚑ Markerad' : '⚐ Markera'}</button>` : ''}
      <button onclick="favorite(${q.id})">${state.favorites.includes(q.id) ? '★ Sparad' : '☆ Spara'}</button>
      <button onclick="report(${q.id})">Rapportera fel</button>
    </div>
    ${exam ? overview(s) : ''}
    <div class="row">
      <button class="link" onclick="home()">${exam ? 'Till startsidan (klockan går)' : 'Pausa och fortsätt senare'}</button>
      ${exam ? '<button class="link" onclick="submitExam()">Lämna in nu</button>' : ''}
    </div></section>`;
  if (shown) {
    // fyll i efter rendering så att skärmläsare läser upp resultatet
    requestAnimationFrame(() => {
      const fb = document.getElementById('feedback');
      if (fb) fb.innerHTML = `${a === q.answer ? `<p><strong>Rätt!</strong></p>` : whyWrong(q, a)}<p class="rule"><strong>Regeln:</strong> ${q.explanation}</p>${questionSources(q)}`;
      app.querySelector('button.primary')?.focus({ preventScroll: true });
    });
  }
}

// Kort förklaring till varför det valda svaret är fel
function whyWrong(q, a, compact) {
  const note = Array.isArray(q.why) ? q.why[a] : null;
  if (!note) return compact ? '' : '<p><strong>Inte rätt den här gången.</strong></p>';
  return `<p class="why">${compact ? '' : '<strong>Inte rätt.</strong> '}<span>Därför stämmer inte ”${q.options[a]}”:</span> ${note}</p>`;
}

// ---------- rapportera fel ----------
const REPORT_REPO = 'https://github.com/IG-IT/Korkort-Teori';
const REPORT_REASONS = ['Fel svar markerat som rätt', 'Otydlig eller tvetydig formulering', 'Bilden stämmer inte med frågan', 'Regeln är inaktuell', 'Stavfel eller språkfel', 'Annat'];
function reportText(q, reason, note, chosen, reveal) {
  const s = state.session;
  const lines = [`Fråga ${q.id} (${q.category}${q.topic ? ' / ' + q.topic : ''})`, `Fråga: ${q.question}`, 'Svarsalternativ:',
    ...q.options.map((o, i) => `  ${i + 1}. ${o}${reveal && i === q.answer ? '  [markerat rätt]' : ''}${i === chosen ? '  [mitt svar]' : ''}`),
    `Problem: ${reason}`];
  if (note) lines.push(`Kommentar: ${note}`);
  lines.push(`Läge: ${s ? s.mode : 'Genomgång'} · Behörighet: ${state.licenses.join('+')} · ${day()}`);
  return lines.join('\n');
}
function report(id, chosen, reveal) {
  const q = bank.get(id), d = document.getElementById('dialog');
  if (!q) return;
  const s = state.session;
  if (chosen === undefined && s && s.ids[s.index] === id) chosen = s.answers[id];
  // Under övningsprovet avslöjas inte rätt svar i rapporten
  if (reveal === undefined) reveal = !(s && s.mode === 'Prov');
  if (!d) return console.log(reportText(q, REPORT_REASONS[0], '', chosen, reveal));
  d.innerHTML = `<div class="dlg report" role="dialog" aria-modal="true" aria-labelledby="rtitle">
    <h2 id="rtitle">Rapportera fel · fråga ${q.id}</h2>
    <label>Vad är fel?<select id="r-reason">${REPORT_REASONS.map(r => `<option>${esc(r)}</option>`).join('')}</select></label>
    <label>Kommentar (valfritt)<textarea id="r-note" rows="3" maxlength="600" placeholder="Beskriv gärna vad som borde stå i stället och var regeln finns."></textarea></label>
    <small>Rapporten innehåller frågans nummer och text, ditt svar och din kommentar – inga personuppgifter.</small>
    <div class="row"><button class="primary" data-send>Skicka via GitHub</button><button data-copy>Kopiera text</button><button data-cancel>Avbryt</button></div></div>`;
  d.hidden = false;
  const back = document.activeElement;
  const text = () => reportText(q, d.querySelector('#r-reason').value, d.querySelector('#r-note').value.trim(), chosen, reveal);
  const close = () => { d.hidden = true; d.innerHTML = ''; document.removeEventListener('keydown', key, true); back?.focus?.({ preventScroll: true }); };
  const key = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
  document.addEventListener('keydown', key, true);
  d.onclick = e => { if (e.target === d) close(); };
  d.querySelector('[data-cancel]').onclick = close;
  d.querySelector('[data-send]').onclick = () => {
    const url = `${REPORT_REPO}/issues/new?title=${encodeURIComponent(`Fel i fråga ${q.id}: ${d.querySelector('#r-reason').value}`)}&body=${encodeURIComponent(text())}`;
    window.open(url, '_blank', 'noopener');
    close(); toast('Tack! Rapporten öppnas på GitHub.');
  };
  d.querySelector('[data-copy]').onclick = () => {
    const t = text();
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject())
      .then(() => { close(); toast(`Rapporten för fråga ${q.id} är kopierad.`); })
      .catch(() => { const n = d.querySelector('#r-note'); n.value = t; n.select(); toast('Markera och kopiera texten manuellt.'); });
  };
  d.querySelector('#r-reason').focus();
}

function overview(s) {
  const done = s.ids.filter(id => s.answers[id] !== undefined).length;
  return `<details class="overview" ${s.showGrid ? 'open' : ''} ontoggle="if(state.session)state.session.showGrid=this.open">
    <summary>Översikt · ${done} / ${s.ids.length} besvarade${s.flags.length ? ` · ${s.flags.length} markerade` : ''}</summary>
    <div class="grid">${s.ids.map((id, i) => {
      const ans = s.answers[id] !== undefined, fl = s.flags.includes(id);
      return `<button class="${ans ? 'answered' : ''} ${fl ? 'flagged' : ''} ${i === s.index ? 'current' : ''}" onclick="jump(${i})" aria-label="Fråga ${i + 1}${ans ? ', besvarad' : ', obesvarad'}${fl ? ', markerad' : ''}">${i + 1}</button>`;
    }).join('')}</div>
    <small>Grön = besvarad · orange kant = markerad</small></details>`;
}

function answer(i) {
  const s = state.session; if (!s) return;
  const q = bank.get(s.ids[s.index]);
  if (s.mode !== 'Prov' && s.answers[q.id] !== undefined) return;
  s.answers[q.id] = i;
  save();
  quiz();
}
function favorite(id) { state.favorites = state.favorites.includes(id) ? state.favorites.filter(x => x !== id) : [...state.favorites, id]; save(); quiz(); }
function flag() { const s = state.session, id = s.ids[s.index]; s.flags = s.flags.includes(id) ? s.flags.filter(x => x !== id) : [...s.flags, id]; save(); quiz(); }
function go(i) { const s = state.session; if (!s) return; s.index = Math.min(Math.max(0, i), s.ids.length - 1); save(); quiz(); scrollTo(0, 0); }
function next() { const s = state.session; if (!s) return; if (s.index === s.ids.length - 1) return s.mode === 'Prov' ? submitExam() : finish(); go(s.index + 1); }
function prev() { if (state.session) go(state.session.index - 1); }
function jump(i) { go(i); }

async function submitExam() {
  const s = state.session; if (!s) return;
  const open = s.ids.filter(id => s.answers[id] === undefined).length;
  const parts = [];
  if (open) parts.push(`${open} obesvarade`);
  if (s.flags.length) parts.push(`${s.flags.length} markerade`);
  if (await ask(parts.length ? `Du har ${parts.join(' och ')} frågor. Lämna in ändå?` : 'Lämna in provet?', 'Lämna in') && state.session === s) finish();
}

function finish() {
  const s = state.session; if (!s) return;
  const correct = id => s.answers[id] === bank.get(id).answer;
  const exam = s.mode === 'Prov';
  const scored = s.ids.filter(id => !s.unscored.includes(id)), right = scored.filter(correct).length;
  for (const id of s.ids) {
    state.mistakes = state.mistakes.filter(x => x !== id);
    if (!correct(id)) state.mistakes.push(id);
  }
  for (const id of s.ids) {
    if (s.answers[id] === undefined) continue;
    const ok = correct(id), level = ok ? Math.min(5, (state.mastery[id]?.level || 0) + 1) : 0;
    state.mastery[id] = { level, due: Date.now() + 86400000 * INTERVALS[level] };
    const cat = bank.get(id).category, r = state.recent[cat] = Array.isArray(state.recent[cat]) ? state.recent[cat] : [];
    r.push(ok ? 1 : 0);
    if (r.length > RECENT_MAX) r.splice(0, r.length - RECENT_MAX);
  }
  state.history.push({ mode: s.mode, date: s.date, right, total: scored.length, seconds: Math.round(s.seconds), ...(s.lic ? { lic: s.lic } : {}) });
  if (state.history.length > HISTORY_MAX) state.history.splice(0, state.history.length - HISTORY_MAX);
  if (s.mode === 'Dagens' && state.days[s.date]) {
    const d = state.days[s.date];
    d.completed = [...new Set([...(d.completed || []), ...s.ids])];
    d.done = d.completed.length >= state.goal;
  }
  state.session = null;
  save();
  setView('result');
  const pct = scored.length ? Math.round(right / scored.length * 100) : 0;
  const verdict = exam ? (right >= EXAM.pass ? '✓ Godkänt övningsprov' : 'Inte godkänt än – fortsätt träna') + ` · gräns ${EXAM.pass} av ${scored.length}` : `${pct} % rätt`;
  const wrong = s.ids.filter(id => !correct(id)).map(id => {
    const q = bank.get(id), a = s.answers[id];
    return `<section class="panel review"><strong>${q.question}</strong>${s.unscored.includes(id) ? ' <small>(räknas inte)</small>' : ''}
      ${q.image ? `<div class="illustration">${q.image}</div>` : ''}
      <p class="your">${a === undefined ? 'Obesvarad' : `Ditt svar: ${q.options[a]}`}</p>
      <p class="right">Rätt svar: ${q.options[q.answer]}</p>${a === undefined ? '' : whyWrong(q, a, true)}<p class="rule"><strong>Regeln:</strong> ${q.explanation}</p>${questionSources(q)}
      <button class="link" onclick="report(${id}, ${a === undefined ? 'undefined' : a}, true)">Rapportera fel i fråga ${id}</button></section>`;
  }).join('');
  app.innerHTML = `<section class="panel"><h2>${exam && right < EXAM.pass ? 'Provet är klart' : 'Bra jobbat!'}</h2>
    <p class="big">${right} / ${scored.length} rätt</p><p>${verdict} · ${duration(s.seconds)}</p>
    ${wrong ? `<p>Nedan ser du ${s.ids.filter(id => !correct(id)).length} frågor att titta på igen.</p>` : '<p>Alla rätt!</p>'}
    <button class="primary" onclick="home()">Till startsidan</button></section>${wrong}`;
}

function stats() {
  setView('stats');
  const h = state.history, total = h.reduce((a, x) => a + x.total, 0), right = h.reduce((a, x) => a + x.right, 0);
  const time = Object.values(state.time).reduce((a, b) => a + (Number(b) || 0), 0);
  const since = n => { const d = new Date(); d.setDate(d.getDate() - n + 1); return d.toLocaleDateString('sv-SE'); };
  const period = n => Object.entries(state.time).filter(([k]) => k >= since(n)).reduce((a, [, v]) => a + (Number(v) || 0), 0);
  const rows = CATS.map((c, i) => {
    const qs = pool().filter(q => q.category === c), r = Array.isArray(state.recent[c]) ? state.recent[c] : [];
    const pct = r.length ? Math.round(r.reduce((a, b) => a + b, 0) / r.length * 100) : null;
    const mastered = qs.filter(q => (state.mastery[q.id]?.level || 0) >= 2).length;
    return { c, i, n: qs.length, pct, answered: r.length, mastered };
  }).sort((a, b) => (a.pct ?? 101) - (b.pct ?? 101));
  const level = p => p === null ? '' : p < 70 ? 'low' : p < 85 ? 'mid' : 'high';
  app.innerHTML = `<section class="panel"><h2>Din statistik</h2>
    <p>${total ? Math.round(right / total * 100) : 0} % rätt · ${h.length} avslutade pass</p>
    <p>Idag: ${duration(state.time[day()] || 0)}<br>Senaste 7 dagar: ${duration(period(7))}<br>Senaste 30 dagar: ${duration(period(30))}<br>Totalt: ${duration(time)}</p>
    <p>Unika frågor i aktuell cykel: ${state.seen.filter(inPool).length} / ${pool().length}</p></section>
    <section class="panel"><h2>Redo för provet?</h2>
    ${state.licenses.map(l => { const ex = h.filter(x => x.mode === 'Prov' && (x.lic || 'B') === l).slice(-3), ready = ex.length === 3 && ex.every(x => x.right >= EXAM.pass);
      return `<h3>Behörighet ${l} · ${LIC_NAME[l]}</h3>${ex.length ? `<p>Senaste övningsprov: ${ex.map(x => `<span class="${x.right >= EXAM.pass ? 'ok' : 'nok'}">${x.right}/${x.total}</span>`).join(' · ')}</p>` : '<p>Inga övningsprov ännu.</p>'}
      <p>${ready ? 'Tre godkända övningsprov i rad – ett bra tecken!' : `Riktmärke: tre godkända övningsprov i rad (minst ${EXAM.pass} av 65).`}</p>`; }).join('')}
    <small>Frågebanken är egen och mindre än det riktiga provet – se det som en fingervisning.</small></section>
    <section class="panel"><h2>Per ämne</h2><small>Svagast först · senaste ${RECENT_MAX} svaren per ämne</small>
    ${rows.map(r => `<div class="catrow"><div class="catname"><strong>${esc(r.c)}</strong>
      <span>${r.pct === null ? 'ej tränat' : `${r.pct} % rätt (${r.answered} svar)`} · ${r.mastered}/${r.n} säkra</span></div>
      <div class="bar ${level(r.pct)}"><i style="width:${r.pct ?? 0}%"></i></div>
      <button onclick="topic(${r.i})">Träna</button></div>`).join('')}
    <small>”Säkra” = rätt minst två gånger i rad. Dagens träning väljer svaga ämnen oftare (ungefär dubbelt så ofta vid 50 % som vid 90 %), men alla ämnen kommer med. Efter minst ${MIN_ANSWERS} svar per ämne.</small></section>
    <section class="panel"><h2>Historik</h2>${h.slice(-50).reverse().map(x => `<p>${esc(x.date)} · ${esc(x.mode)} · ${x.right}/${x.total} · ${duration(x.seconds)}</p>`).join('') || 'Inga avslutade pass.'}</section>`;
}

function settings() {
  setView('settings');
  app.innerHTML = `<section class="panel"><h2>Inställningar</h2>
    ${licPicker(true)}
    <label>Dagligt riktmärke <select onchange="state.goal=Number(this.value);save()">${[5, 10, 20].map(n => `<option ${state.goal === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label><p></p>
    <label>Tema <select onchange="state.theme=this.value;theme();save()">${['auto', 'light', 'dark'].map((x, i) => `<option value="${x}" ${state.theme === x ? 'selected' : ''}>${['System', 'Ljust', 'Mörkt'][i]}</option>`).join('')}</select></label>
    <div class="row"><button onclick="backup()">Exportera fil</button><button onclick="copyBackup()">Kopiera data</button></div>
    <label>Importera säkerhetskopia <input type="file" accept="application/json" onchange="restore(this.files[0])"></label>
    <p><button onclick="resetAll()">Nollställ</button></p></section>
    <section class="panel"><h2>Källor och installation</h2><p>Egna övningsfrågor. Kontrollera aktuella regler hos <a href="https://www.transportstyrelsen.se/sv/vagtrafik/">Transportstyrelsen</a> och <a href="https://www.trafikverket.se/korkort/ta-korkort/personbil-och-latt-lastbil/">Trafikverket</a>.</p>
    <p>iPhone: Safari → Dela → Lägg till på hemskärmen. Android: webbläsarens meny → Installera app.</p>
    <p>Tangentbord: 1–3 väljer svar, Enter går vidare, ← föregående i provet.</p>
    <p>Data sparas på denna enhet. Exportera regelbundet.</p></section>`;
}

function backup() {
  if (dirty) save();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: 'application/json' }));
  a.download = `korkort-backup-${day()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function restore(f) {
  if (!f) return;
  try {
    const x = JSON.parse(await f.text());
    if (!x || typeof x !== 'object' || !x.days || !Array.isArray(x.history) || !Array.isArray(x.seen) || !Array.isArray(x.mistakes) || !Array.isArray(x.favorites) || !x.time) throw Error();
    if (!(await ask('Ersätta lokala data med säkerhetskopian?', 'Ersätt'))) return;
    state = normalize(x);
    save(); theme(); home();
  } catch { info('Ogiltig säkerhetskopia'); }
}

async function resetAll() {
  if (!(await ask('Radera alla studiedata? Det går inte att ångra.', 'Radera'))) return;
  state = fresh(); save(); theme(); home();
}

function copyBackup() {
  if (dirty) save();
  navigator.clipboard.writeText(JSON.stringify(state))
    .then(() => toast('Data kopierad. Spara texten som en .json-fil.'))
    .catch(() => toast('Kunde inte kopiera.'));
}

// ---------- tangentbord ----------
document.addEventListener('keydown', e => {
  if (view !== 'quiz' || !state.session || dialogOpen() || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target.closest('input, select, textarea, summary')) return;
  if (/^[1-9]$/.test(e.key)) {
    const b = app.querySelectorAll('button.option')[Number(e.key) - 1];
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  } else if (e.key === 'Enter' && !e.target.closest('button')) {
    const p = app.querySelector('button.primary');
    if (p && !p.disabled) { e.preventDefault(); p.click(); }
  } else if (e.key === 'ArrowLeft' && state.session.mode === 'Prov' && state.session.index > 0) prev();
});

// ---------- start ----------
theme();
save();
home();

try { if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
    const offer = w => toast('En ny version finns.', { label: 'Uppdatera', run: () => { if (dirty) save(); w.postMessage('SKIP_WAITING'); } });
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      if (w) w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); });
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(console.warn);
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true;
    if (dirty) save();
    location.reload();
  });
} } catch (e) { console.warn(e); }
