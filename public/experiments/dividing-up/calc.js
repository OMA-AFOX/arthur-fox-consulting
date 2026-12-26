// The sums, kept apart from the page so they can be tested. Money is in whole pence (or cents), dates are YYYY-MM-DD.

export const GROUPS = {
  need: { name: 'Needs', aim: 50, colour: '#257de0' },
  want: { name: 'Wants', aim: 30, colour: '#f47230' },
  save: { name: 'Saving', aim: 20, colour: '#00b894' },
};
export const CATS = {
  home: { name: 'Rent or mortgage', g: 'need' }, bills: { name: 'Bills', g: 'need' }, food: { name: 'Groceries', g: 'need' }, travel: { name: 'Getting around', g: 'need' },
  health: { name: 'Health', g: 'need' }, family: { name: 'Children and family', g: 'need' }, debt: { name: 'Debt payments', g: 'need' },
  out: { name: 'Eating out', g: 'want' }, fun: { name: 'Fun', g: 'want' }, shop: { name: 'Shopping', g: 'want' }, subs: { name: 'Subscriptions', g: 'want' }, trips: { name: 'Holidays', g: 'want' }, other: { name: 'Everything else', g: 'want' },
  save: { name: 'Saving and investing', g: 'save' },
};
export const REPEATS = { '': 'Just once', week: 'Every week', month: 'Every month', year: 'Every year' };

const DAY = 864e5, utc = (d) => Date.parse(`${d}T00:00:00Z`), iso = (t) => new Date(t).toISOString().slice(0, 10);
export const monthOf = (d) => d.slice(0, 7);
export function addMonths(m, n) { const [y, x] = m.split('-').map(Number), t = y * 12 + x - 1 + n; return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`; }
export const daysIn = (m) => { const [y, x] = m.split('-').map(Number); return new Date(Date.UTC(y, x, 0)).getUTCDate(); };
export const addDays = (d, n) => iso(utc(d) + n * DAY);

/** The dates an entry falls on in a month. A bill on the 31st falls on the last day of shorter months. */
export function datesIn(e, m) {
  const first = `${m}-01`, last = `${m}-${daysIn(m)}`, day = e.date.slice(8), out = [];
  if (!e.repeat) return monthOf(e.date) === m ? [e.date] : [];
  if (last < e.date) return [];
  if (e.repeat === 'week') {
    const gap = Math.ceil((utc(first) - utc(e.date)) / DAY / 7);
    for (let d = addDays(e.date, Math.max(0, gap) * 7); d <= last; d = addDays(d, 7)) out.push(d);
  } else if (e.repeat === 'month' || e.date.slice(5, 7) === m.slice(5)) out.push(`${m}-${String(Math.min(+day, daysIn(m))).padStart(2, '0')}`);
  return out.filter((d) => d >= e.date && (!e.until || d <= e.until));
}

/** Splits an amount evenly. Odd pennies go to whoever comes first, so it always adds up. */
export function evenly(amount, ids) {
  const each = Math.floor(amount / ids.length), left = amount - each * ids.length;
  return Object.fromEntries(ids.map((id, n) => [id, each + (n < left ? 1 : 0)]));
}
/** What an entry costs you: your share if it's split, otherwise all of it */
export const mine = (e) => (e.parts ? e.parts.me || 0 : e.amt);

export function month(entries, m, today) {
  const t = { in: 0, out: 0, soon: 0, cats: {}, groups: { need: 0, want: 0, save: 0 }, rows: [] };
  for (const e of entries) for (const date of datesIn(e, m)) {
    const a = mine(e), later = date > today;
    t.rows.push({ e, date, a, later });
    if (e.type === 'in') { t.in += a; continue; }
    t.out += a;
    if (later) t.soon += a;
    t.cats[e.cat] = (t.cats[e.cat] || 0) + a;
    t.groups[CATS[e.cat].g] += a;
  }
  t.left = t.in - t.out;
  t.rows.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return t;
}

/** What each person owes you, up to today. Below zero means you owe them. */
export function balances(entries, settled, people, today) {
  const b = Object.fromEntries(people.map((p) => [p.id, 0]));
  for (const e of entries) {
    if (!e.parts || e.type === 'in') continue;
    let times = 0;
    for (let m = monthOf(e.date); m <= monthOf(today); m = addMonths(m, 1)) { times += datesIn(e, m).filter((d) => d <= today).length; if (!e.repeat) break; }
    if (e.by === 'me') { for (const [id, part] of Object.entries(e.parts)) if (id in b) b[id] += part * times; } else if (e.by in b) b[e.by] -= (e.parts.me || 0) * times;
  }
  for (const s of settled) if (s.who in b) b[s.who] += s.amt; // paying you back is minus, you paying them is plus
  return b;
}

export function number(text) {
  const digits = String(text).replace(/[^\d.-]/g, ''), n = Number(digits);
  return digits && Number.isFinite(n) && n >= 0 ? n : null;
}

/** Checks a backup before it replaces anything. Returns null if it isn't one of ours. */
export function readBackup(text) {
  let d;
  try { d = JSON.parse(text); } catch { return null; }
  if (d?.app !== 'dividing-up' || !Array.isArray(d.entries)) return null;
  const ok = (n) => Number.isInteger(n) && n >= 0, date = (x) => /^\d{4}-\d\d-\d\d$/.test(x) && !Number.isNaN(utc(x)), id = (x) => /^[a-z0-9]{1,20}$/i.test(x);
  const people = (Array.isArray(d.people) ? d.people : []).filter((p) => id(p?.id) && p.id !== 'me' && typeof p.name === 'string').map((p) => ({ id: p.id, name: p.name.slice(0, 40) }));
  const known = new Set(['me', ...people.map((p) => p.id)]);
  const entries = d.entries.filter((e) => e && id(e.id) && typeof e.name === 'string' && ok(e.amt) && date(e.date) && (e.type === 'in' || CATS[e.cat])).map((e) => {
    const parts = e.parts && Object.keys(e.parts).every((k) => known.has(k)) && Object.values(e.parts).every(ok) && Object.values(e.parts).reduce((a, b) => a + b, 0) === e.amt ? { ...e.parts } : null;
    return { id: e.id, type: e.type === 'in' ? 'in' : 'out', name: e.name.slice(0, 80), amt: e.amt, date: e.date, ...(e.type === 'in' ? {} : { cat: e.cat }), ...(REPEATS[e.repeat] && e.repeat ? { repeat: e.repeat } : {}), ...(date(e.until) ? { until: e.until } : {}), ...(parts ? { parts, by: known.has(e.by) ? e.by : 'me' } : {}) };
  });
  return {
    entries, people, cur: /^[A-Z]{3}$/.test(d.cur) ? d.cur : 'USD',
    budgets: Object.fromEntries(Object.entries(d.budgets || {}).filter(([k, v]) => CATS[k] && ok(v) && v > 0)),
    settled: (Array.isArray(d.settled) ? d.settled : []).filter((s) => id(s?.id) && known.has(s.who) && Number.isInteger(s.amt) && date(s.date)).map((s) => ({ id: s.id, who: s.who, amt: s.amt, date: s.date })),
  };
}
