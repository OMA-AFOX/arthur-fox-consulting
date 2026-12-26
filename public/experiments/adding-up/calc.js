// The sums, kept apart from the page so they can be tested. Everything is worked out in dollars, then shown in the person's currency.
// Prices come from Sizing Up's data: [kind, ticker, name, price, worth, change over a day %, over a week %, picture].

/** In the order they're drawn. `access` is roughly how fast it could become cash. */
export const CLASSES = {
  stocks: { name: 'Stocks and funds', one: 'Stock or fund', hint: 'Shares, ETFs, index funds', live: 'se', access: 'days', colour: '#257de0' },
  crypto: { name: 'Crypto', one: 'Crypto', hint: 'Bitcoin, stablecoins, tokens', live: 'c', access: 'days', colour: '#f47230' },
  cash: { name: 'Cash', one: 'Cash', hint: 'Current accounts and savings', access: 'now', colour: '#00b894' },
  commodities: { name: 'Commodities', one: 'Commodity', hint: 'Gold, silver, oil funds', live: 'm', access: 'days', colour: '#f2a600' },
  private: { name: 'Private companies', one: 'Private company', hint: 'Your business, startup shares, options', access: 'slow', colour: '#ee7fac' },
  bonds: { name: 'Bonds', one: 'Bond', hint: 'Government and company bonds', access: 'days', colour: '#008a17' },
  pension: { name: 'Pension', one: 'Pension', hint: 'Workplace, private, 401(k), SIPP', access: 'locked', colour: '#6a4ce2' },
  property: { name: 'Property', one: 'Property', hint: 'Home, rentals, land', access: 'slow', colour: '#ec4647' },
  other: { name: 'Everything else', one: 'Something else', hint: 'Car, art, watches, money you’re owed', access: 'slow', colour: '#8a93a5' },
};
export const DEBT = { name: 'Debts', one: 'Debt', hint: 'Mortgage, loans, credit cards', colour: '#5b6478' };
const GRAMS = 31.1034768;

export const key = (i) => `${i[0]}-${i[1]}`;
/** Two coins can share a ticker. The list is biggest first, so the bigger one keeps it. */
export function index(items) {
  const m = new Map();
  for (const i of items) if (!m.has(key(i))) m.set(key(i), i);
  return m;
}

/** What one holding is worth in dollars. Null if there's no price or rate for it. */
export function worth(h, prices, fx) {
  if (h.live) {
    const p = prices.get(h.live)?.[3] ?? h.price;
    return p > 0 ? (p * h.qty) / (h.unit === 'g' ? GRAMS : 1) : null;
  }
  return fx[h.cur] > 0 ? h.value / fx[h.cur] : null;
}

export function totals(list, prices, fx) {
  const t = { assets: 0, debts: 0, net: 0, day: 0, income: 0, interest: 0, by: {}, access: {}, missing: [] };
  for (const h of list) {
    const w = worth(h, prices, fx);
    if (w == null) { t.missing.push(h); continue; }
    if (h.k === 'debt') { t.debts += w; t.interest += (w * (h.rate || 0)) / 100; continue; }
    t.assets += w;
    t.income += (w * (h.rate || 0)) / 100;
    t.by[h.k] = (t.by[h.k] || 0) + w;
    const a = CLASSES[h.k].access;
    t.access[a] = (t.access[a] || 0) + w;
    const d = h.live && prices.get(h.live)?.[5];
    if (d) t.day += w - w / (1 + d / 100);
  }
  t.net = t.assets - t.debts;
  return t;
}

/** Calendar-year returns, in %, mostly US figures and rounded. Gold stands in for commodities. */
export const YEARS = {
  2008: { label: '2008, the banking crash', moves: { stocks: -37, crypto: 0, cash: 0, commodities: 4, private: -37, bonds: 5, pension: -22, property: -18, other: 0 }, note: 'Crypto didn’t exist yet, so it stays put.' },
  2022: { label: '2022, when inflation hit', moves: { stocks: -18, crypto: -64, cash: 0, commodities: 0, private: -18, bonds: -13, pension: -16, property: 6, other: 0 }, note: 'Stocks and bonds fell together, which is rare.' },
};
export function stress(t, moves) {
  let change = 0;
  for (const [k, v] of Object.entries(t.by)) change += (v * (moves[k] || 0)) / 100;
  return { change, net: t.net + change };
}

const BIG = ['AAPL', 'MSFT', 'NVDA', 'AMZN', 'GOOGL', 'META', 'AVGO', 'TSLA'];
const BROAD = ['VOO', 'IVV', 'SPY', 'VTI', 'ITOT', 'QQQ'];
const pc = (n) => (n > 0 && n < 0.01 ? 'under 1%' : `${Math.round(n * 100)}%`);

/** Plain observations, never advice. `look` marks the ones worth a second thought. */
export function checks(list, prices, fx, { spend, money, now }) {
  const t = totals(list, prices, fx), out = [];
  if (!t.assets) return out;
  const own = list.filter((h) => h.k !== 'debt').map((h) => [h, worth(h, prices, fx) || 0]).sort((a, b) => b[1] - a[1]);
  const single = own.find(([h]) => ['stocks', 'crypto', 'private', 'commodities'].includes(h.k) && !h.live?.startsWith('e-'));
  if (single) {
    const s = single[1] / t.assets;
    out.push({ look: s > 0.2, title: `${single[0].name} is ${pc(s)} of what you own`, text: `It’s your biggest single bet. If it halved, you’d be down ${money(single[1] / 2)}.` });
  }
  const cash = t.by.cash || 0;
  if (spend > 0) {
    const m = cash / spend;
    out.push({ look: m < 3, title: `Your cash would last ${m < 1 ? 'less than a month' : m >= 24 ? `${Math.round(m / 12)} years` : `${Math.floor(m)} month${Math.floor(m) === 1 ? '' : 's'}`}`, text: `That’s at ${money(spend)} a month, without selling anything.` });
  }
  const quick = ((t.access.now || 0) + (t.access.days || 0)) / t.assets;
  out.push({ look: quick < 0.1, title: `You could reach ${pc(quick)} of it within days`, text: quick > 0.99 ? 'Nothing is tied up in property, pensions or private companies.' : 'The rest is in things that take months to sell, or that are locked away.' });
  const debts = list.filter((h) => h.k === 'debt' && h.rate > 0).sort((a, b) => b.rate - a.rate);
  if (t.debts) {
    const d = t.debts / t.assets;
    out.push({ look: d > 0.6, title: `You owe ${pc(d)} of what you own`, text: t.interest ? `Interest comes to about ${money(t.interest)} a year.` : 'Add the interest rates to see what it costs each year.' });
    const saved = list.filter((h) => h.k === 'cash'), best = Math.max(0, ...saved.map((h) => h.rate || 0));
    if (debts[0] && cash > 0 && debts[0].rate > best + 3) out.push({ look: true, title: `${debts[0].name} costs ${debts[0].rate}% while your cash earns ${best ? `up to ${best}%` : 'nothing'}`, text: 'The gap between the two is money going out each year.' });
  }
  const funds = list.filter((h) => BROAD.includes(h.live?.slice(2)) && h.live[0] === 'e'), both = list.filter((h) => h.live?.[0] === 's' && BIG.includes(h.live.slice(2)));
  if (funds.length && both.length) out.push({ look: false, title: `You own ${both[0].name} twice`, text: `Once directly, and again inside ${funds[0].name}, where the biggest US companies carry the most weight.` });
  const old = list.filter((h) => !h.live && h.k !== 'cash' && h.at && now - h.at > 90 * 864e5);
  if (old.length) out.push({ look: true, title: `${old.length === 1 ? `${old[0].name} hasn’t` : `${old.length} values haven’t`} been updated in three months`, text: 'Anything without a live price only changes when you change it.' });
  return out.sort((a, b) => b.look - a.look);
}

/** Reads a number as people type it: 1,250.50 or £1 250 */
export function number(text) {
  const digits = String(text).replace(/[^\d.-]/g, ''), n = Number(digits);
  return digits && Number.isFinite(n) && n >= 0 ? n : null;
}

/** Checks a backup before it replaces anything. Returns null if it isn't one of ours. */
export function readBackup(text) {
  let d;
  try { d = JSON.parse(text); } catch { return null; }
  if (d?.app !== 'adding-up' || !Array.isArray(d.items)) return null;
  const ok = (n) => typeof n === 'number' && Number.isFinite(n) && n >= 0;
  const items = d.items.filter((h) => h && typeof h.name === 'string' && (h.k === 'debt' || CLASSES[h.k]) && (h.live ? typeof h.live === 'string' && ok(h.qty) : ok(h.value) && /^[A-Z]{3}$/.test(h.cur)))
    .map((h, n) => ({ id: `b${n}`, k: h.k, name: h.name.slice(0, 80), ...(h.live ? { live: h.live, qty: h.qty, ...(h.unit === 'g' ? { unit: 'g' } : {}), ...(ok(h.price) ? { price: h.price } : {}) } : { value: h.value, cur: h.cur }), ...(ok(h.rate) ? { rate: h.rate } : {}), ...(ok(h.at) ? { at: h.at } : {}) }));
  const targets = Object.fromEntries(Object.entries(d.targets || {}).filter(([k, v]) => CLASSES[k] && ok(v) && v <= 100));
  const days = (Array.isArray(d.days) ? d.days : []).filter((x) => /^\d{4}-\d\d-\d\d$/.test(x?.[0]) && Number.isFinite(x[1])).map(([a, b]) => [a, b]);
  return { items, targets, days, cur: /^[A-Z]{3}$/.test(d.cur) ? d.cur : 'USD', spend: ok(d.spend) ? d.spend : null };
}
