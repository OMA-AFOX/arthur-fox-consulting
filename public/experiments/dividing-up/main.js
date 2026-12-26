import { CATS, GROUPS, REPEATS, addDays, addMonths, balances, datesIn, daysIn, evenly, month, monthOf, number, readBackup } from './calc.js';

const STORE = 'dividing-up';
const CURS = ['USD', 'GBP', 'EUR', 'BRL', 'AUD', 'CAD', 'CHF', 'INR', 'SGD', 'NZD', 'SEK', 'NOK', 'DKK', 'PLN', 'MXN', 'ZAR', 'AED'];
const $ = (i) => document.getElementById(i);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const newId = () => Math.random().toString(36).slice(2, 10);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const guess = () => ({ GB: 'GBP', BR: 'BRL', AU: 'AUD', CA: 'CAD', CH: 'CHF', IN: 'INR', SG: 'SGD', NZ: 'NZD', SE: 'SEK', NO: 'NOK', DK: 'DKK', PL: 'PLN', IE: 'EUR', DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR', NL: 'EUR', PT: 'EUR', BE: 'EUR', AT: 'EUR', FI: 'EUR' })[(navigator.language || '').split('-')[1]] || 'USD';
const blank = (cur) => ({ cur, entries: [], people: [], budgets: {}, settled: [] });

let me = blank(guess()), example = true, view = 'budget', m = monthOf(today()), aiming = false, draft = null;

/** A made-up few months, so there's something to look at before anyone types */
function sample() {
  const now = monthOf(today()), from = addMonths(now, -5), day = (d, back = 0) => { const x = addMonths(now, -back); return `${x}-${String(Math.min(d, daysIn(x))).padStart(2, '0')}`; };
  const half = (amt) => evenly(amt, ['me', 'sam']), out = (name, cat, amt, date, more = {}) => ({ id: newId(), type: 'out', name, cat, amt, date, ...more }), every = { repeat: 'month' };
  const entries = [
    { id: newId(), type: 'in', name: 'Pay', amt: 312000, date: `${from}-01`, repeat: 'month' },
    out('Rent', 'home', 148000, `${from}-01`, { ...every, by: 'me', parts: half(148000) }), out('Electricity and gas', 'bills', 11200, `${from}-05`, { ...every, by: 'sam', parts: half(11200) }), out('Internet', 'bills', 3200, `${from}-08`, { ...every, by: 'me', parts: half(3200) }),
    out('Student loan', 'debt', 14000, `${from}-03`, every), out('Travel pass', 'travel', 9800, `${from}-02`, every), out('Music and films', 'subs', 2400, `${from}-12`, every), out('Gym', 'fun', 3500, `${from}-15`, every), out('Into savings', 'save', 45000, `${from}-02`, every), out('Weekly shop', 'food', 7400, `${from}-04`, { repeat: 'week', by: 'me', parts: half(7400) }),
  ];
  [[0, 0], [1, 9000], [2, -4000], [3, 14000], [4, 3000], [5, -6000]].forEach(([b, x]) => entries.push(
    out('Dinner with friends', 'out', 9600, day(6, b), { by: 'jo', parts: evenly(9600, ['me', 'sam', 'jo']) }), out('Lunches', 'out', 6200 + Math.round(x / 4), day(9, b)), out('Clothes', 'shop', 8800 + Math.max(0, x), day(13, b)), out('Concert tickets', 'fun', 7000 + Math.round(x / 2), day(18, b))));
  const s = { cur: me.cur, entries, people: [{ id: 'sam', name: 'Sam' }, { id: 'jo', name: 'Jo' }], budgets: { home: 74000, bills: 8000, food: 20000, travel: 10000, out: 12000, shop: 8000, fun: 12000, subs: 2500, save: 45000 }, settled: [] };
  const b = balances(entries, [], s.people, addDays(`${now}-01`, -1)); // last month was settled
  s.settled = Object.entries(b).filter(([, v]) => v).map(([who, v]) => ({ id: newId(), who, amt: -v, date: addDays(`${now}-01`, -1) }));
  return s;
}
let shownSample = sample();
const data = () => (example ? { ...shownSample, cur: me.cur } : me);

const money = (p, exact) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: me.cur, currencyDisplay: 'narrowSymbol', ...(exact || p % 100 ? {} : { minimumFractionDigits: 0 }) }).format(p / 100).replace('-', '−');
const plain = (p) => (p / 100).toFixed(p % 100 ? 2 : 0);
const cents = (t) => { const n = number(t); return n == null ? null : Math.round(n * 100); };
const say = (t) => { $('status').textContent = t; $('status').hidden = !t; };
const words = (d, o) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
const who = (id) => (id === 'me' ? 'you' : data().people.find((p) => p.id === id)?.name || 'someone');
const share = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : '–');

const backup = () => JSON.stringify({ app: 'dividing-up', ...me });
function restore() { try { const d = readBackup(localStorage.getItem(STORE) || ''); if (d) { me = d; example = false; } } catch { /* storage is off, so it starts with the example */ } }
function store() { if (example) return; try { localStorage.setItem(STORE, backup()); } catch { say('This browser won’t save your budget. Save a backup before you close the page.'); } }

function draw() {
  store();
  const d = data(), now = today(), t = month(d.entries, m, now), current = m === monthOf(now), any = d.entries.length > 0;
  $('example').hidden = !example;
  $('month').textContent = words(`${m}-01`, { month: 'long', year: 'numeric' });
  $('net-label').textContent = t.left < 0 ? 'Over by' : m > monthOf(now) ? 'Will be left' : current ? 'Left this month' : 'Was left';
  $('net').textContent = money(Math.abs(t.left)); $('net').classList.toggle('minus', t.left < 0);
  const left = daysIn(m) - +now.slice(8) + 1;
  $('day').textContent = current && t.left > 0 && any ? `About ${money(Math.floor(t.left / left / 100) * 100)} a day until the ${daysIn(m)}${daysIn(m) === 31 ? 'st' : 'th'}` : '';
  $('sums').innerHTML = `<div><dt>Money in</dt><dd>${money(t.in)}</dd></div><div><dt>Money out</dt><dd>${money(t.out)}</dd></div>${current && t.soon ? `<div><dt>Still to go out</dt><dd>${money(t.soon)}</dd></div>` : ''}`;
  $('empty').hidden = any; $('full').hidden = !any;
  $('budget').hidden = view !== 'budget'; $('shared').hidden = view !== 'shared';
  for (const b of document.querySelectorAll('.views button')) b.setAttribute('aria-pressed', b.dataset.view === view);
  drawSplit(t); drawCats(t, d); drawMonths(d, now); drawList(t); drawShared(d, now);
}

function drawSplit(t) {
  const base = t.in || t.out, spare = Math.max(0, t.in - t.out), parts = Object.entries(GROUPS);
  $('bar').innerHTML = parts.filter(([k]) => t.groups[k]).map(([k, g]) => `<span style="flex:${t.groups[k]} 1 0;background:${g.colour}"></span>`).join('') + (spare ? `<span style="flex:${spare} 1 0;background:var(--line)"></span>` : '');
  $('bar').setAttribute('aria-label', parts.map(([k, g]) => `${g.name} ${share(t.groups[k], base)}`).join(', '));
  $('split').innerHTML = `<tr><th></th><th>Share</th><th>Rule of thumb</th><th>Amount</th></tr>` + parts.map(([k, g]) => `<tr><td><i class="dot" style="background:${g.colour}"></i>${g.name}</td><td>${share(t.groups[k], base)}</td><td class="gap">${g.aim}%</td><td>${money(t.groups[k])}</td></tr>`).join('') + (spare ? `<tr><td><i class="dot" style="background:var(--edge)"></i>Not spent</td><td>${share(spare, base)}</td><td></td><td>${money(spare)}</td></tr>` : '');
  $('split-note').textContent = t.in ? 'Shares are of the money that came in.' : 'Shares are of what you spent, as there’s no income this month.';
}

function drawCats(t, d) {
  $('aim').textContent = aiming ? 'Done' : Object.keys(d.budgets).length ? 'Change budgets' : 'Set budgets'; $('aim').hidden = example; $('aim').setAttribute('aria-expanded', aiming);
  const rows = Object.entries(CATS).filter(([k]) => aiming || t.cats[k] || d.budgets[k]).sort(([a], [b]) => (aiming ? 0 : (t.cats[b] || 0) - (t.cats[a] || 0)));
  $('cats').innerHTML = rows.map(([k, c]) => {
    const v = t.cats[k] || 0, b = d.budgets[k];
    if (aiming) return `<tr><td>${c.name}</td><td class="gap">${money(v)} this month</td><td><input data-aim="${k}" inputmode="decimal" autocomplete="off" aria-label="Monthly budget for ${c.name}" value="${b ? plain(b) : ''}" placeholder="None"></td></tr>`;
    const over = b && v > b && k !== 'save', note = !b ? '' : k === 'save' ? (v >= b ? 'Goal reached' : `${money(b - v)} to your goal`) : over ? `${money(v - b)} over` : v === b ? `All of ${money(b)} used` : `${money(b - v)} left of ${money(b)}`;
    return `<tr class="${over ? 'over' : ''}"><td colspan="2">${c.name}${b ? `<span class="track"><i style="width:${Math.min(100, (v / b) * 100)}%"></i></span>` : ''}</td><td>${money(v)}<span class="gap">${note}</span></td></tr>`;
  }).join('') || '<tr><td>Nothing has gone out this month.</td></tr>';
}

function drawMonths(d, now) {
  const list = [...Array(6).keys()].map((n) => addMonths(m, n - 5)).map((x) => [x, month(d.entries, x, now)]).map(([x, t]) => [x, t.out - t.groups.save]), top = Math.max(1, ...list.map((x) => x[1]));
  $('months').innerHTML = list.map(([x, v]) => `<button data-month="${x}" aria-current="${x === m}" aria-label="${words(`${x}-01`, { month: 'long', year: 'numeric' })}: ${money(v)}"><span>${v ? money(Math.round(v / 100) * 100) : ''}</span><i style="height:${(v / top) * 118}px"></i><span>${words(`${x}-01`, { month: 'short' })}</span></button>`).join('');
}

const line = (r) => {
  const { e, a, later } = r, bits = [e.type === 'in' ? 'Income' : CATS[e.cat].name];
  if (e.parts) bits.push(`${e.by === 'me' ? 'you' : esc(who(e.by))} paid ${money(e.amt)}`);
  if (e.repeat) bits.push({ week: 'weekly', month: 'monthly', year: 'yearly' }[e.repeat]);
  return `<button class="item ${e.type === 'in' ? 'in' : ''} ${later ? 'later' : ''}" data-id="${e.id}"><b>${esc(e.name)}</b><span>${e.type === 'in' ? '+' : ''}${money(a)}</span><small>${bits.join(' · ')}</small><small>${e.parts ? 'your share' : later ? 'to come' : ''}</small></button>`;
};
function byDay(rows) {
  const days = new Map();
  for (const r of rows) days.set(r.date, [...(days.get(r.date) || []), r]);
  return [...days].map(([d, rs]) => `<div class="group"><h3><span>${d === today() ? 'Today' : words(d, { weekday: 'short', day: 'numeric', month: 'short' })}</span></h3>${rs.map(line).join('')}</div>`).join('');
}
function drawList(t) { $('list').innerHTML = byDay(t.rows) || '<p class="sub" style="margin-top:16px">Nothing in or out this month yet.</p>'; }

function drawShared(d, now) {
  const b = balances(d.entries, d.settled, d.people, now);
  $('people').innerHTML = d.people.map((p) => { const v = b[p.id]; return `<div class="person"><div><b>${v ? (v > 0 ? `${esc(p.name)} owes you ${money(v)}` : `You owe ${esc(p.name)} ${money(-v)}`) : `You and ${esc(p.name)} are even`}</b></div>${v ? `<button class="alt" data-settle="${p.id}">Mark as paid</button>` : `<button class="link" data-drop="${p.id}">Remove</button>`}</div>`; }).join('') || '<p class="sub" style="margin-top:14px">Nobody yet. Add a shared cost and say who it’s split with.</p>';
  const t = month(d.entries.filter((e) => e.parts), m, now);
  const paid = d.settled.filter((s) => monthOf(s.date) === m).map((s) => `<div class="person"><p>${words(s.date, { day: 'numeric', month: 'short' })}: ${s.amt < 0 ? `${esc(who(s.who))} paid you ${money(-s.amt)}` : `You paid ${esc(who(s.who))} ${money(s.amt)}`}</p><button class="link" data-undo="${s.id}">Undo</button></div>`).join('');
  $('shared-list').innerHTML = (byDay(t.rows) + paid) || '<p class="sub" style="margin-top:14px">No shared costs this month.</p>';
}

// Adding and changing
function begin() { if (example) { example = false; me = blank(me.cur); aiming = false; draw(); } }
const exampleNote = () => { say('That’s part of the example. Press Start mine to make your own.'); scrollTo(0, 0); };
function open(type, e) {
  begin();
  const now = today(), sharing = type === 'share';
  draft = e ? { ...e, custom: !!e.parts && JSON.stringify(Object.values(e.parts).sort()) !== JSON.stringify(Object.values(evenly(e.amt, Object.keys(e.parts))).sort()) } : { type: type === 'in' ? 'in' : 'out', date: monthOf(now) === m ? now : `${m}-01`, with: sharing ? me.people.slice(0, 1).map((p) => p.id) : [], sharing };
  if (e) draft.with = e.parts ? Object.keys(e.parts).filter((k) => k !== 'me') : [];
  const d = draft, inc = d.type === 'in';
  $('dlg-h').textContent = e ? `Change ${e.name}` : inc ? 'Add income' : sharing ? 'Add a shared cost' : 'Add a cost';
  const cats = Object.entries(GROUPS).map(([g, x]) => `<optgroup label="${x.name}">${Object.entries(CATS).filter(([, c]) => c.g === g).map(([k, c]) => `<option value="${k}"${(d.cat || 'food') === k ? ' selected' : ''}>${c.name}</option>`).join('')}</optgroup>`).join('');
  $('step').innerHTML = `<label class="field"><span>${inc ? 'Where’s it from?' : 'What is it?'}</span><input id="name" maxlength="80" autocomplete="off" value="${esc(d.name || '')}" placeholder="${inc ? 'Pay' : 'Weekly shop'}"></label>
    <div class="pair"><label class="field"><span>${inc ? 'Amount' : 'Full cost'}</span><input id="amt" inputmode="decimal" autocomplete="off" value="${d.amt != null ? plain(d.amt) : ''}"></label><label class="field"><span>${e?.repeat ? 'First date' : 'Date'}</span><input id="date" type="date" value="${d.date}"></label></div>
    <div class="${inc ? '' : 'pair'}">${inc ? '' : `<label class="field"><span>Category</span><select id="cat">${cats}</select></label>`}<label class="field"><span>How often?</span><select id="repeat">${Object.entries(REPEATS).map(([k, v]) => `<option value="${k}"${(d.repeat || '') === k ? ' selected' : ''}>${v}</option>`).join('')}</select></label></div>
    ${inc ? '' : `<fieldset><legend>Split it with</legend><div class="chips" id="with"></div><div class="two" style="margin-top:8px"><input id="person" maxlength="40" autocomplete="off" placeholder="Someone new" aria-label="Name of someone new"><button type="button" class="alt" id="person-add">Add</button></div></fieldset><div id="sharing"></div>`}
    <p class="err" id="err" role="alert"></p><div class="end"><button type="submit" class="main">${e ? 'Save' : 'Add'}</button>${e ? `<span class="btns">${e.repeat && !e.until ? '<button type="button" class="link" id="stop">Stop repeating</button>' : ''}<button type="button" class="link del" id="del">Remove${e.repeat ? ' every one' : ''}</button></span>` : ''}</div>`;
  if (!inc) {
    chips();
    $('person-add').onclick = addPerson;
    $('person').onkeydown = (k) => { if (k.key === 'Enter') { k.preventDefault(); addPerson(); } };
    $('amt').oninput = () => { if (d.with.length) parts(); };
  }
  if ($('del')) $('del').onclick = () => { me.entries = me.entries.filter((x) => x.id !== e.id); $('dlg').close(); draw(); };
  if ($('stop')) $('stop').onclick = () => { me.entries = me.entries.map((x) => (x.id === e.id ? { ...x, until: today() } : x)); $('dlg').close(); draw(); say(`${e.name} won’t repeat after today.`); };
  if (!$('dlg').open) $('dlg').showModal();
  if (matchMedia('(pointer:fine)').matches) $('name').focus();
}
function chips() {
  $('with').innerHTML = me.people.map((p) => `<label><input type="checkbox" value="${p.id}"${draft.with.includes(p.id) ? ' checked' : ''}>${esc(p.name)}</label>`).join('') || (draft.sharing ? '' : '<span class="gap">Leave this empty if it’s all yours.</span>');
  $('with').onchange = () => { draft.with = [...$('with').querySelectorAll(':checked')].map((x) => x.value); parts(); };
  parts();
}
function addPerson() {
  const name = $('person').value.trim();
  if (!name) return $('person').focus();
  let p = me.people.find((x) => x.name.toLowerCase() === name.toLowerCase());
  if (!p) { p = { id: newId(), name }; me.people.push(p); }
  draft.with = [...new Set([...draft.with, p.id])]; $('person').value = ''; chips();
}
function parts() {
  const d = draft;
  if (!d.with.length) { $('sharing').innerHTML = ''; return; }
  const ids = ['me', ...d.with], amt = cents($('amt').value) || 0, by = $('by')?.value || d.by || 'me', typed = Object.fromEntries([...document.querySelectorAll('[data-part]')].map((x) => [x.dataset.part, x.value]));
  const even = evenly(amt, ids);
  $('sharing').innerHTML = `<div class="pair"><label class="field"><span>Who paid?</span><select id="by">${ids.map((i) => `<option value="${i}"${i === by ? ' selected' : ''}>${i === 'me' ? 'You' : esc(who(i))}</option>`).join('')}</select></label><label class="field"><span>How to split it?</span><select id="how"><option value="">Equally</option><option value="1"${d.custom ? ' selected' : ''}>By amount</option></select></label></div>` + (d.custom
    ? `<div class="parts">${ids.map((i) => `<label>${i === 'me' ? 'You' : esc(who(i))}<input data-part="${i}" inputmode="decimal" autocomplete="off" value="${esc(typed[i] ?? plain(d.parts?.[i] ?? even[i]))}"></label>`).join('')}</div>`
    : amt ? `<p class="field"><small>${new Set(Object.values(even)).size > 1 ? 'About ' : ''}${money(even[ids.at(-1)], true)} each.</small></p>` : '');
  $('how').onchange = () => { d.custom = !!$('how').value; parts(); };
}
function submit(ev) {
  ev.preventDefault();
  const d = draft, bad = (el, t) => { $('err').textContent = t; el.focus(); }, amt = cents($('amt').value), date = $('date').value;
  if (!amt) return bad($('amt'), 'Enter an amount, such as 42.50.');
  if (!/^\d{4}-\d\d-\d\d$/.test(date)) return bad($('date'), 'Choose a date.');
  if (date < '2000-01-01') return bad($('date'), 'Choose a date after 2000.');
  if (d.sharing && !d.with.length) return bad($('person'), 'Choose or add someone to split it with.');
  const e = { id: d.id || newId(), type: d.type, name: $('name').value.trim() || $('name').placeholder, amt, date, ...($('repeat').value ? { repeat: $('repeat').value } : {}), ...(d.until && $('repeat').value ? { until: d.until } : {}) };
  if (d.type === 'out') {
    e.cat = $('cat').value;
    if (d.with.length) {
      const ids = ['me', ...d.with]; e.by = $('by').value; e.parts = evenly(amt, ids);
      if (d.custom) {
        for (const x of document.querySelectorAll('[data-part]')) { const v = x.value.trim() ? cents(x.value) : 0; if (v == null) return bad(x, 'Enter each share as a number.'); e.parts[x.dataset.part] = v; }
        const sum = Object.values(e.parts).reduce((a, b) => a + b, 0);
        if (sum !== amt) return bad(document.querySelector('[data-part]'), `The shares come to ${money(sum, true)}. They need to come to ${money(amt, true)}.`);
      }
    }
  }
  me.entries = d.id ? me.entries.map((x) => (x.id === d.id ? e : x)) : [...me.entries, e];
  $('dlg').close(); say('');
  if (!datesIn(e, m).length) m = monthOf(date);
  draw();
}

function wire() {
  $('cur').innerHTML = [...new Set([...CURS, me.cur])].map((c) => `<option${c === me.cur ? ' selected' : ''}>${c}</option>`).join('');
  $('cur').onchange = () => { me.cur = $('cur').value; draw(); };
  $('prev').onclick = () => { m = addMonths(m, -1); draw(); };
  $('next').onclick = () => { m = addMonths(m, 1); draw(); };
  $('start').onclick = () => { m = monthOf(today()); view = 'budget'; say(''); begin(); scrollTo(0, 0); };
  $('dlg-x').onclick = () => $('dlg').close();
  $('dlg').onclick = (e) => { if (e.target === $('dlg')) $('dlg').close(); };
  $('dlg').onclose = () => { if (!example) draw(); };
  $('form').oninput = () => { if ($('err')) $('err').textContent = ''; };
  $('form').onsubmit = submit;
  $('aim').onclick = () => { aiming = !aiming; draw(); };
  document.addEventListener('input', (e) => { const k = e.target.dataset?.aim; if (!k) return; const v = cents(e.target.value); if (v) me.budgets[k] = v; else delete me.budgets[k]; store(); });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-add],[data-view],[data-month],[data-settle],[data-drop],[data-undo],.item');
    if (!t) return;
    const d = t.dataset;
    if (d.view) { view = d.view; draw(); } else if (d.month) { m = d.month; draw(); } else if (d.add) open(d.add);
    else if (example) exampleNote();
    else if (d.settle) { const v = balances(me.entries, me.settled, me.people, today())[d.settle]; me.settled.push({ id: newId(), who: d.settle, amt: -v, date: today() }); m = monthOf(today()); draw(); }
    else if (d.undo) { me.settled = me.settled.filter((s) => s.id !== d.undo); draw(); }
    else if (d.drop) { if (me.entries.some((x) => x.parts && d.drop in x.parts)) return say(`${who(d.drop)} is still part of some shared costs, so they stay on the list.`); me.people = me.people.filter((p) => p.id !== d.drop); me.settled = me.settled.filter((s) => s.who !== d.drop); draw(); }
    else { const x = me.entries.find((y) => y.id === d.id); open(x.type, x); }
  });
  $('save').onclick = () => { if (example || !me.entries.length) return say('There’s nothing of yours to save yet.'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([backup()], { type: 'application/json' })); a.download = `dividing-up-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  $('load').onclick = () => $('file').click();
  $('file').onchange = async () => {
    const f = $('file').files[0]; $('file').value = '';
    const d = f && readBackup(await f.text());
    if (!d) return say('That file isn’t a Dividing Up backup.');
    if (!example && me.entries.length && !confirm('Replace the budget you have now with this backup?')) return;
    me = d; example = false; say(''); $('cur').value = me.cur; draw();
  };
  $('wipe').onclick = () => { if (example) return say('There’s nothing of yours to delete yet.'); if (!confirm('Delete your whole budget from this browser? You can’t undo this.')) return; try { localStorage.removeItem(STORE); } catch { /* nothing was stored */ } me = blank(me.cur); example = true; aiming = false; shownSample = sample(); say(''); draw(); };
}
restore(); wire(); draw();
