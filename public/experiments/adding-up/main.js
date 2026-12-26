import { CLASSES, DEBT, YEARS, checks, index, number, readBackup, stress, totals, worth } from './calc.js';

const DATA = 'https://afox-market.afox-im.workers.dev/data', STORE = 'adding-up';
const CURS = { USD: 'US dollar', GBP: 'British pound', EUR: 'Euro', BRL: 'Brazilian real', AUD: 'Australian dollar', CAD: 'Canadian dollar', CHF: 'Swiss franc', JPY: 'Japanese yen', INR: 'Indian rupee', CNY: 'Chinese yuan', HKD: 'Hong Kong dollar', SGD: 'Singapore dollar', NZD: 'New Zealand dollar', SEK: 'Swedish krona', NOK: 'Norwegian krone', DKK: 'Danish krone', PLN: 'Polish złoty', CZK: 'Czech koruna', MXN: 'Mexican peso', ZAR: 'South African rand', AED: 'UAE dirham', SAR: 'Saudi riyal', KRW: 'South Korean won', TRY: 'Turkish lira', ILS: 'Israeli shekel', THB: 'Thai baht' };
// US-listed versions of foreign shares. One of these can stand for several shares, or a part of one, back home.
const ADRS = new Set('NVS AZN SHEL HSBC MUFG BHP TTE BUD HDB UL UBS SNY RIO GSK BP SMFG IBN BBVA SAN BTI MFG PBR ING NGG NVO SONY TSM BABA PDD TCEHY TM SAP ASML ARM EQNR RY TD ENB BMO BNS CM CNQ CP AEM BN'.split(' '));
const $ = (i) => document.getElementById(i);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const kindOf = (k) => (k === 'debt' ? DEBT : CLASSES[k]);
const newId = () => Math.random().toString(36).slice(2, 10);

let prices = new Map(), all = [], fx = { USD: 1 }, fresh = null, loaded = false, view = 'own', aiming = false, moves = null, year = '2022';
let me = { cur: guess(), items: [], targets: {}, days: [], spend: null, hide: false }, example = true;

function guess() {
  const r = (navigator.language || '').split('-')[1];
  return { GB: 'GBP', BR: 'BRL', AU: 'AUD', CA: 'CAD', CH: 'CHF', JP: 'JPY', IN: 'INR', SG: 'SGD', NZ: 'NZD', SE: 'SEK', NO: 'NOK', DK: 'DKK', PL: 'PLN', IE: 'EUR', DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR', NL: 'EUR', PT: 'EUR', BE: 'EUR', AT: 'EUR', FI: 'EUR' }[r] || 'USD';
}
// A made-up portfolio, so there's something to look at before anyone types
const SAMPLE = [
  { id: 'x1', k: 'stocks', name: 'Vanguard S&P 500', live: 'e-VOO', qty: 90 }, { id: 'x2', k: 'stocks', name: 'Nvidia', live: 's-NVDA', qty: 190 }, { id: 'x3', k: 'stocks', name: 'Apple', live: 's-AAPL', qty: 40 },
  { id: 'x4', k: 'crypto', name: 'Bitcoin', live: 'c-BTC', qty: 0.55 }, { id: 'x5', k: 'crypto', name: 'Ethereum', live: 'c-ETH', qty: 5 }, { id: 'x6', k: 'cash', name: 'Easy-access savings', value: 21000, cur: 'USD', rate: 4 },
  { id: 'x7', k: 'commodities', name: 'Gold', live: 'm-GOLD', qty: 4 }, { id: 'x8', k: 'private', name: 'Startup shares', value: 25000, cur: 'USD' }, { id: 'x9', k: 'bonds', name: 'Government bonds', value: 18000, cur: 'USD', rate: 4.2 },
  { id: 'x10', k: 'pension', name: 'Workplace pension', value: 74000, cur: 'USD' }, { id: 'x11', k: 'property', name: 'Flat', value: 390000, cur: 'USD' }, { id: 'x12', k: 'debt', name: 'Mortgage', value: 248000, cur: 'USD', rate: 4.8 }, { id: 'x13', k: 'debt', name: 'Credit card', value: 3200, cur: 'USD', rate: 23 },
];

const items = () => (example ? SAMPLE : me.items);
const rate = () => fx[me.cur] || 1;
const shownCur = () => (fx[me.cur] ? me.cur : 'USD');
function money(usd, plain) {
  if (me.hide && !plain) return '•••';
  const n = usd * rate(), big = Math.abs(n) >= 1000;
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: shownCur(), currencyDisplay: 'narrowSymbol', minimumFractionDigits: big || n === 0 ? 0 : 2, maximumFractionDigits: big || n === 0 ? 0 : 2 }).format(n).replace('-', '−');
}
const unitPrice = (usd) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'USD', ...(usd >= 1 ? { maximumFractionDigits: 2 } : { maximumSignificantDigits: 3 }) }).format(usd);
const share = (n) => (n > 0 && n < 0.005 ? '<1%' : `${Math.round(n * 100)}%`);

function restore() {
  try {
    const d = readBackup(localStorage.getItem(STORE) || '');
    if (d) { me = { ...me, ...d, hide: !!JSON.parse(localStorage.getItem(STORE)).hide }; example = false; }
  } catch { /* storage is off, so it starts with the example */ }
}
const backup = () => JSON.stringify({ app: 'adding-up', ...me });
function store() {
  if (example) return;
  try { localStorage.setItem(STORE, backup()); } catch { say('This browser won’t save your list. Save a backup before you close the page.'); }
}
function say(t) { $('status').textContent = t; $('status').hidden = !t; }
/** One net worth a day, for the line at the top */
function remember(t) {
  if (example || !loaded || !me.items.length || t.missing.length) return;
  const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  me.days = [...me.days.filter(([x]) => x !== day), [day, Math.round(t.net * 100) / 100]].slice(-1500);
}

function draw() {
  const list = items(), t = totals(list, prices, fx);
  remember(t); store();
  $('example').hidden = !example;
  $('hide').setAttribute('aria-pressed', me.hide);
  $('hide').textContent = me.hide ? 'Show amounts' : 'Hide amounts';
  $('net').textContent = loaded || !list.some((h) => h.live) ? money(t.net) : '…';
  const moved = loaded && Math.abs(t.day) >= 0.005;
  $('day').textContent = moved ? `${t.day > 0 ? '▲' : '▼'} ${me.hide ? share(Math.abs(t.day) / (t.assets || 1)) : money(Math.abs(t.day))} in the last day` : '';
  $('sums').innerHTML = `<div><dt>You own</dt><dd>${money(t.assets)}</dd></div><div><dt>You owe</dt><dd>${money(t.debts)}</dd></div>${t.income ? `<div><dt>Income a year</dt><dd>${money(t.income)}</dd></div>` : ''}`;
  if (t.missing.length && loaded) say(`There’s no price right now for ${t.missing.map((h) => h.name).join(', ')}, so ${t.missing.length > 1 ? 'they aren’t' : 'it isn’t'} counted.`);
  $('empty').hidden = list.length > 0; $('full').hidden = !list.length;
  drawLine(); drawMix(t); drawChecks(list); drawList(list, t); drawWhat(t);
  $('own').hidden = view !== 'own'; $('what').hidden = view !== 'what';
  for (const b of document.querySelectorAll('.views button')) b.setAttribute('aria-pressed', b.dataset.view === view);
}

function drawLine() {
  const d = example ? [] : me.days;
  $('line').hidden = d.length < 2;
  if (d.length < 2) return;
  const v = d.map((x) => x[1]), lo = Math.min(...v), hi = Math.max(...v), at = (n) => [d.length > 1 ? (n / (d.length - 1)) * 300 : 0, 52 - ((v[n] - lo) / (hi - lo || 1)) * 46];
  const words = (n) => `${new Date(d[n][0]).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}: ${money(d[n][1])}`;
  $('line').innerHTML = `<svg viewBox="0 0 300 58" preserveAspectRatio="none" role="img" aria-label="Net worth from ${words(0)} to ${words(d.length - 1)}"><path d="M${d.map((_, n) => at(n).map((x) => x.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="#a9c1ff" stroke-width="2" vector-effect="non-scaling-stroke"/><path id="hair" stroke="#fff" vector-effect="non-scaling-stroke"/></svg><p>Since ${words(0)}</p>`;
  const svg = $('line').firstChild, p = $('line').lastChild;
  svg.onpointermove = (e) => { const b = svg.getBoundingClientRect(), n = Math.max(0, Math.min(d.length - 1, Math.round(((e.clientX - b.left) / b.width) * (d.length - 1)))); $('hair').setAttribute('d', `M${at(n)[0]} 0V58`); p.textContent = words(n); };
  svg.onpointerleave = () => { $('hair').removeAttribute('d'); p.textContent = `Since ${words(0)}`; };
}

function drawMix(t) {
  const got = Object.entries(CLASSES).filter(([k]) => t.by[k] > 0);
  $('bar').innerHTML = got.map(([k, c]) => `<span style="flex:${t.by[k]} 1 0;background:${c.colour}" data-tip="${esc(`${c.name}: ${money(t.by[k])}, ${share(t.by[k] / t.assets)}`)}"></span>`).join('');
  $('bar').setAttribute('aria-label', got.map(([k, c]) => `${c.name} ${share(t.by[k] / t.assets)}`).join(', '));
  $('aim').textContent = aiming ? 'Done' : Object.values(me.targets).some(Boolean) ? 'Change your target mix' : 'Set a target mix';
  $('aim').setAttribute('aria-expanded', aiming); $('aim').hidden = example;
  const aims = example ? {} : me.targets, some = Object.values(aims).some(Boolean), rows = aiming ? Object.entries(CLASSES) : Object.entries(CLASSES).filter(([k]) => t.by[k] > 0 || aims[k]);
  rows.sort(([a], [b]) => (aiming ? 0 : (t.by[b] || 0) - (t.by[a] || 0)));
  $('mix').innerHTML = (aiming || some ? `<tr><th></th><th>Now</th><th>Target</th><th>${aiming ? 'Worth' : 'To get there'}</th></tr>` : '') + rows.map(([k, c]) => {
    const v = t.by[k] || 0, off = ((aims[k] || 0) / 100) * t.assets - v;
    const name = `<td><i class="dot" style="background:${c.colour}"></i>${c.name}</td><td>${share(v / (t.assets || 1))}</td>`;
    if (aiming) return `<tr>${name}<td><input data-aim="${k}" inputmode="decimal" aria-label="Target for ${c.name}, in per cent" value="${aims[k] || ''}">%</td><td>${money(v)}</td></tr>`;
    if (some) return `<tr>${name}<td>${aims[k] || 0}%</td><td class="gap">${Math.abs(off) < t.assets * 0.01 ? 'On target' : `${money(Math.abs(off))} ${off > 0 ? 'more' : 'less'}`}</td></tr>`;
    return `<tr>${name}<td>${money(v)}</td></tr>`;
  }).join('') + (aiming ? '<tr><td colspan="4" class="gap" id="aim-sum"></td></tr>' : '');
  if (aiming) aimSum();
}
function aimSum() { const n = Object.values(me.targets).reduce((a, b) => a + (b || 0), 0); $('aim-sum').textContent = n === 100 ? 'Your targets add up to 100%.' : `Your targets add up to ${+n.toFixed(1)}%. They should come to 100%.`; }

function drawChecks(list) {
  const spend = example ? 2600 : me.spend;
  if (document.activeElement !== $('spend')) $('spend').value = spend ? Math.round(spend * (example ? rate() : 1)) : '';
  $('checks').innerHTML = checks(list, prices, fx, { spend: spend ? (example ? spend : spend / rate()) : null, money, now: Date.now() }).map((c) => `<li${c.look ? ' class="look"' : ''}><b>${esc(c.title)} </b><p>${esc(c.text)}</p></li>`).join('');
}

function drawList(list, t) {
  const block = (k, c, total) => {
    const mine = list.filter((h) => h.k === k).map((h) => [h, worth(h, prices, fx)]).sort((a, b) => (b[1] || 0) - (a[1] || 0));
    if (!mine.length) return '';
    return `<div class="group"><h3><span>${c.name}</span><span>${money(total)}</span></h3>${mine.map(([h, w]) => {
      const p = h.live && prices.get(h.live), d = p?.[5];
      const how = h.live ? (me.hide ? 'Live price' : `${new Intl.NumberFormat('en-GB', { maximumFractionDigits: 8 }).format(h.qty)}${h.k === 'commodities' && h.live[0] === 'm' ? (h.unit === 'g' ? ' g' : ' oz') : ''} at ${unitPrice(p?.[3] ?? h.price ?? 0)}`) : h.rate ? `${k === 'debt' ? 'Costs' : 'Pays'} ${h.rate}% a year` : 'Your own figure';
      return `<button class="item" data-id="${h.id}"><b>${esc(h.name)}</b><span>${w == null ? 'No price' : money(w)}</span><small>${how}</small><small class="${d > 0.05 ? 'up' : d < -0.05 ? 'down' : ''}">${d == null ? '' : `${d > 0.05 ? '▲ ' : d < -0.05 ? '▼ ' : ''}${Math.abs(d).toFixed(1)}%`}</small></button>`;
    }).join('')}</div>`;
  };
  $('list').innerHTML = Object.entries(CLASSES).sort(([a], [b]) => (t.by[b] || 0) - (t.by[a] || 0)).map(([k, c]) => block(k, c, t.by[k] || 0)).join('') + block('debt', DEBT, t.debts);
}

function drawWhat(t) {
  moves ||= { ...YEARS[2022].moves };
  $('years').innerHTML = Object.entries(YEARS).map(([y, v]) => `<button data-year="${y}" aria-pressed="${year === y}">${v.label}</button>`).join('') + `<button data-year="" aria-pressed="${year === ''}">Nothing changes</button>`;
  $('sliders').innerHTML = Object.entries(CLASSES).filter(([k]) => t.by[k] > 0).map(([k, c]) => `<label><span><i class="dot" style="background:${c.colour}"></i>${c.name}</span><em data-for="${k}"></em><output data-out="${k}"></output><input type="range" min="-90" max="50" step="1" value="${moves[k] || 0}" data-move="${k}"></label>`).join('') || '<p class="sub">Add something first, then come back.</p>';
  drawResult(t);
}
function drawResult(t) {
  const s = stress(t, moves), part = t.net > 0 ? Math.abs(s.change) / t.net : null;
  $('result').textContent = !t.assets ? '' : Math.abs(s.change) < 0.005 ? `You’d still have ${money(t.net)}.` : `You’d be ${s.change < 0 ? 'down' : 'up'} ${me.hide && part != null ? share(part) : money(Math.abs(s.change))}, leaving ${money(s.net)}.`;
  $('result-note').textContent = !t.assets ? '' : `${part != null && s.change ? `That’s ${share(part)} of your net worth. ` : ''}${YEARS[year] ? `${YEARS[year].note} These are rounded returns for the year, mostly from the US.` : ''}`;
  for (const o of document.querySelectorAll('[data-out]')) { const v = moves[o.dataset.out] || 0; o.textContent = `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}%`; }
  for (const e of document.querySelectorAll('[data-for]')) { const v = ((t.by[e.dataset.for] || 0) * (moves[e.dataset.for] || 0)) / 100; e.textContent = v && !me.hide ? `${v > 0 ? '+' : ''}${money(v)}` : ''; }
}

// Adding and changing
const typeButtons = () => [...Object.entries(CLASSES), ['debt', DEBT]].map(([k, c]) => `<button type="button" data-type="${k}"><b>${c.one}</b><span>${c.hint}</span></button>`).join('');
let draft = null;
function begin() { if (example) { document.body.classList.remove('wait'); example = false; view = 'own'; draw(); } }
function open(h) {
  begin();
  draft = h ? { ...h } : null;
  if (h) details(); else { $('dlg-h').textContent = 'What are you adding?'; $('step').innerHTML = `<div class="types">${typeButtons()}</div>`; }
  $('dlg').showModal();
}
function pickType(k) {
  if (!$('dlg').open) { begin(); $('dlg').showModal(); }
  draft = { k };
  if (CLASSES[k]?.live && all.length) search(); else details();
}
function search() {
  $('dlg-h').textContent = `Add ${draft.k === 'stocks' ? 'a stock or fund' : draft.k === 'crypto' ? 'crypto' : 'a commodity'}`;
  $('step').innerHTML = `<label class="field"><span>Search by name or ticker</span><input id="q" type="search" autocomplete="off" placeholder="${{ stocks: 'Apple, VOO, Samsung', crypto: 'Bitcoin, SOL', commodities: 'Gold, silver' }[draft.k]}"></label><div id="found"></div><p><button type="button" class="link" id="own-value">Not here? Enter its value yourself</button></p>`;
  found(); $('q').oninput = found; $('own-value').onclick = () => { draft = { k: draft.k, name: $('q').value.trim() }; details(); };
  if (matchMedia('(pointer:fine)').matches) $('q').focus();
}
function found() {
  const q = $('q').value.trim().toLowerCase(), hit = all.filter((i) => CLASSES[draft.k].live.includes(i[0]) && (!q || i[1].toLowerCase().startsWith(q) || i[2].toLowerCase().includes(q)));
  if (q) hit.sort((a, b) => (b[1].toLowerCase() === q) - (a[1].toLowerCase() === q));
  $('found').innerHTML = hit.slice(0, 40).map((i) => `<button type="button" data-live="${esc(`${i[0]}-${i[1]}`)}"><span>${esc(i[2])} <small>${esc(i[1])}</small></span><span>${unitPrice(i[3])}</span></button>`).join('') || '<p class="field">Nothing by that name has a live price. You can still add it with a value of your own.</p>';
}
const curs = (sel) => Object.keys(CURS).filter((c) => fx[c] || c === sel || c === 'USD').map((c) => `<option${c === sel ? ' selected' : ''}>${c}</option>`).join('');
function details() {
  const h = draft, c = kindOf(h.k), p = h.live && prices.get(h.live), metal = h.live?.[0] === 'm', owe = h.k === 'debt';
  $('dlg-h').textContent = h.id ? `Change ${h.name}` : h.live ? `Add ${h.name}` : `Add ${/^[aeiou]/i.test(c.one) ? 'an' : c.one === 'Cash' || c.one === 'Something else' || c.one === 'Crypto' ? '' : 'a'} ${c.one.toLowerCase()}`.replace('  ', ' ');
  const tick = h.live?.slice(2), what = h.live?.[0] === 'c' ? `How many ${esc(tick)}?` : metal ? 'How much?' : 'How many shares?';
  $('step').innerHTML = (h.live
    ? `<div class="${metal ? 'two' : ''}"><label class="field"><span>${what}</span><input id="qty" inputmode="decimal" autocomplete="off" value="${h.qty ?? ''}"></label>${metal ? `<select id="unit" aria-label="Unit"><option value="oz">ounces</option><option value="g"${h.unit === 'g' ? ' selected' : ''}>grams</option></select>` : ''}</div>
       <p class="field"><small>${p ? `${unitPrice(p[3])} ${metal ? 'an ounce' : 'each'} right now.` : 'There’s no live price right now, so it uses the last one.'} <b id="calc"></b></small>${h.live[0] === 's' && ADRS.has(tick) ? '<small>This is the US-listed share. One of these can equal several shares, or only part of one, on its home exchange. If you hold it there, enter its value yourself.</small>' : h.live[0] === 's' && tick !== 'BRK.B' && /\./.test(tick) ? '<small>The price is in dollars, converted from its home exchange.</small>' : ''}</p>${h.id ? '' : '<p><button type="button" class="link" id="own-value">Enter its value yourself instead</button></p>'}`
    : `<label class="field"><span>Name</span><input id="name" autocomplete="off" maxlength="80" value="${esc(h.name || '')}" placeholder="${{ stocks: 'Global index fund', bonds: 'Government bonds', crypto: 'Tokens', commodities: 'Oil fund', property: 'Home', cash: 'Savings account', pension: 'Workplace pension', private: 'My company', other: 'Car', debt: 'Mortgage' }[h.k]}"></label>
       <div class="two"><label class="field"><span>${owe ? 'How much is left to pay?' : 'What’s it worth now?'}</span><input id="value" inputmode="decimal" autocomplete="off" value="${h.value ?? ''}"></label><select id="hcur" aria-label="Currency">${curs(h.cur || me.cur)}</select></div>${h.k === 'property' && !h.id ? '<p class="field"><small>Enter the full value here, and add the mortgage as a debt.</small></p>' : ''}`)
    + `<label class="field"><span>${owe ? 'Interest rate, % a year' : { property: 'Rent after costs, % of its value a year', cash: 'Interest, % a year' }[h.k] || 'Dividends or interest, % a year'}</span><input id="rate" inputmode="decimal" autocomplete="off" value="${h.rate ?? ''}" placeholder="Optional"></label>
    <p class="err" id="err" role="alert"></p><div class="end"><button type="submit" class="main">${h.id ? 'Save' : 'Add'}</button>${h.id ? '<button type="button" class="link del" id="del">Remove it</button>' : ''}</div>`;
  const live = () => { const q = number($('qty').value), w = q && worth({ ...h, qty: q, unit: $('unit')?.value }, prices, fx); $('calc').textContent = w ? `That’s ${money(w, true)}.` : ''; };
  if (h.live) { $('qty').oninput = live; if ($('unit')) $('unit').onchange = live; live(); }
  if ($('own-value')) $('own-value').onclick = () => { draft = { k: h.k, name: h.name }; details(); };
  if ($('del')) $('del').onclick = () => { me.items = me.items.filter((x) => x.id !== h.id); $('dlg').close(); say(''); draw(); };
  if (matchMedia('(pointer:fine)').matches) $(h.live ? 'qty' : h.name ? 'value' : 'name').focus();
}
function submit(e) {
  e.preventDefault();
  if (!$('rate')) return;
  const h = draft, bad = (id, t) => { $('err').textContent = t; $(id).focus(); };
  const r = $('rate').value.trim() ? number($('rate').value) : undefined;
  let next;
  if (h.live) {
    const qty = number($('qty').value);
    if (!qty) return bad('qty', 'Enter how many you have, such as 12.5.');
    next = { live: h.live, name: h.name, qty, price: prices.get(h.live)?.[3] ?? h.price, ...($('unit')?.value === 'g' ? { unit: 'g' } : {}) };
  } else {
    const value = number($('value').value), name = $('name').value.trim() || $('name').placeholder;
    if (value == null) return bad('value', 'Enter an amount, such as 12500.');
    next = { name, value, cur: $('hcur').value };
  }
  if (r === null || r > 1000) return bad('rate', 'Enter the rate as a number, such as 4.5, or leave it empty.');
  next = { id: h.id || newId(), k: h.k, ...next, ...(r ? { rate: r } : {}), at: Date.now() };
  me.items = h.id ? me.items.map((x) => (x.id === h.id ? next : x)) : [...me.items, next];
  $('dlg').close(); say(''); draw();
}

function wire() {
  $('types-empty').innerHTML = typeButtons();
  $('cur').onchange = () => { const old = rate(); me.cur = $('cur').value; if (me.spend) me.spend = Math.round((me.spend / old) * rate()); draw(); };
  $('hide').onclick = () => { me.hide = !me.hide; draw(); };
  $('start').onclick = () => { begin(); scrollTo(0, 0); };
  $('add').onclick = () => open();
  $('dlg-x').onclick = () => $('dlg').close();
  $('dlg').onclick = (e) => { if (e.target === $('dlg')) $('dlg').close(); };
  $('form').oninput = () => { if ($('err')) $('err').textContent = ''; };
  $('form').onsubmit = submit;
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-type],[data-live],[data-view],[data-year],.item');
    if (!t) return;
    if (t.dataset.type) pickType(t.dataset.type);
    else if (t.dataset.live) { const i = prices.get(t.dataset.live); draft = { k: draft.k, live: t.dataset.live, name: i[2] }; details(); }
    else if (t.dataset.view) { view = t.dataset.view; draw(); }
    else if (t.dataset.year != null) { year = t.dataset.year; moves = year ? { ...YEARS[year].moves } : {}; draw(); }
    else if (example) say('That’s part of the example. Press Start mine to make your own list.'), scrollTo(0, 0);
    else open(me.items.find((h) => h.id === t.dataset.id));
  });
  document.addEventListener('input', (e) => {
    if (e.target.dataset.move) { moves[e.target.dataset.move] = +e.target.value; year = null; for (const b of document.querySelectorAll('[data-year]')) b.setAttribute('aria-pressed', false); drawResult(totals(items(), prices, fx)); }
    if (e.target.dataset.aim) { me.targets[e.target.dataset.aim] = Math.min(100, number(e.target.value) || 0); aimSum(); store(); }
  });
  $('aim').onclick = () => { aiming = !aiming; draw(); };
  $('spend').oninput = () => { if (example) return; me.spend = number($('spend').value); store(); drawChecks(items()); };
  $('spend').onfocus = () => { if (example) { $('spend').blur(); say('That’s part of the example. Press Start mine to make your own list.'); } };
  $('bar').onpointermove = (e) => { const t = e.target.dataset.tip; $('tip').hidden = !t; if (t) { $('tip').textContent = t; const half = 110; $('tip').style.left = `${Math.max(half, Math.min(innerWidth - half, e.clientX))}px`; $('tip').style.top = `${$('bar').getBoundingClientRect().top + scrollY}px`; } };
  $('bar').onpointerleave = () => { $('tip').hidden = true; };
  $('save').onclick = () => { if (example || !me.items.length) return say('There’s nothing of yours to save yet.'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([backup()], { type: 'application/json' })); a.download = `adding-up-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  $('load').onclick = () => $('file').click();
  $('file').onchange = async () => {
    const f = $('file').files[0]; $('file').value = '';
    const d = f && readBackup(await f.text());
    if (!d) return say('That file isn’t an Adding Up backup.');
    if (!example && me.items.length && !confirm('Replace the list you have now with this backup?')) return;
    me = { ...me, ...d }; example = false; say(''); setCurs(); draw();
  };
  $('wipe').onclick = () => { if (example) return say('There’s nothing of yours to delete yet.'); if (!confirm('Delete your whole list from this browser? You can’t undo this.')) return; try { localStorage.removeItem(STORE); } catch { /* nothing was stored */ } me = { cur: me.cur, items: [], targets: {}, days: [], spend: null, hide: false }; example = true; aiming = false; say(''); draw(); };
}
function setCurs() { $('cur').innerHTML = Object.keys(CURS).filter((c) => fx[c] || c === me.cur).map((c) => `<option value="${c}"${c === me.cur ? ' selected' : ''}>${c}</option>`).join(''); }

restore(); setCurs(); wire(); draw();
if (example) document.body.classList.add('wait');
try {
  const r = await fetch(DATA, { signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error(r.status);
  const d = await r.json();
  prices = index(d.items); all = [...prices.values()];
  if (d.fx) fx = { ...d.fx, USD: 1 };
  if (!fx[me.cur] && example) me.cur = 'USD';
  if (!example) for (const h of me.items) if (h.live && prices.get(h.live)) h.price = prices.get(h.live)[3];
  fresh = d.built; loaded = true;
  $('fresh').textContent = `Prices updated ${new Date(fresh).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}. Shares without round-the-clock trading use their last close.`;
  document.body.classList.remove('wait'); setCurs(); draw();
} catch { document.body.classList.remove('wait'); say('Live prices didn’t load, so this uses the last ones you saw. Reload to try again.'); draw(); }
