// afox-scores: the games' high scores, plus a cookie-free count of visits to the site.
import { BadRun, beforeOrAfter, isGame } from './replay.js';
import { Checker } from './checker.js';
import { statsPage } from './stats.js';

const SITES = new Set(['https://afox.im', 'https://www.afox.im']);
const PAGES = new Set(['home', 'experiments']), EVENTS = /^(book-a-call|email|open:[a-z-]{2,30})$/;
const RUDE = new Set('ASS FUK FUC FCK CUM KKK FAG NIG CNT DIK DIC COK TIT SEX JEW NGR GAY PIS SHT WTF JIZ KUM POO PEE ANL PNS VAG HOE TWT WOG PAK SPC GOK CHK RPE KYS'.split(' '));
const DAY = 864e5, day = (ms = Date.now()) => Math.floor(ms / DAY), hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const sha = async (text) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));

const TABLES = [
  'CREATE TABLE IF NOT EXISTS scores (id INTEGER PRIMARY KEY, game TEXT NOT NULL, tag TEXT NOT NULL, initials TEXT NOT NULL, points INTEGER NOT NULL, puzzle INTEGER, survived INTEGER, proof TEXT NOT NULL UNIQUE, day INTEGER NOT NULL)',
  'CREATE INDEX IF NOT EXISTS best ON scores (game, points DESC)', 'CREATE INDEX IF NOT EXISTS recent ON scores (game, day)', 'CREATE INDEX IF NOT EXISTS puzzles ON scores (game, puzzle)', 'CREATE INDEX IF NOT EXISTS players ON scores (tag, day)',
  'CREATE TABLE IF NOT EXISTS visits (day INTEGER, kind TEXT, name TEXT, count INTEGER NOT NULL, PRIMARY KEY (day, kind, name)) WITHOUT ROWID',
  'CREATE TABLE IF NOT EXISTS settings (name TEXT PRIMARY KEY, value TEXT NOT NULL) WITHOUT ROWID',
];
let ready = null;
const setUp = (db) => (ready ??= db.batch(TABLES.map((sql) => db.prepare(sql))).catch((e) => { ready = null; throw e; }));

async function body(req, most) { if (Number(req.headers.get('content-length')) > most) throw new BadRun(); const text = await req.text(); if (text.length > most) throw new BadRun(); try { return JSON.parse(text); } catch { throw new BadRun(); } }

/** Tailwind keeps times, so the lowest wins. Each world also has a board that adds up a player's best times on all eight of its levels: 'tailwind' for World 1, and 'tailwind-world-2' onwards. */
async function times(db, game, week) {
  const recent = week ? `AND day > ${day() - 7}` : '';
  const world = game === 'tailwind' ? 1 : Number(/^tailwind-world-(\d)$/.exec(game)?.[1] ?? 0), eight = Array.from({ length: 8 }, (_, i) => `tailwind-${(world - 1) * 8 + i + 1}`);
  if (!world) return (await db.prepare(`SELECT initials, MIN(points) AS points, tag FROM scores WHERE game = ? ${recent} GROUP BY tag ORDER BY points, MIN(id) LIMIT 10`).bind(game).all()).results;
  return (await db.prepare(`SELECT initials, SUM(best) AS points, tag FROM (SELECT tag, initials, game, MIN(points) AS best FROM scores WHERE game IN (?, ?, ?, ?, ?, ?, ?, ?) ${recent} GROUP BY tag, game) GROUP BY tag HAVING COUNT(*) = 8 ORDER BY points LIMIT 10`).bind(...eight).all()).results;
}

async function top(db, game, url) {
  if (game.startsWith('tailwind')) return times(db, game, url.searchParams.get('by') === 'week');
  const by = url.searchParams.get('by'), puzzle = Math.trunc(Number(url.searchParams.get('day'))) || 0;
  if (game === 'before-or-after' && by === 'streak') {
    // The longest run of days in a row finished with a chance left. A run that has ended still counts.
    const { results } = await db.prepare('SELECT tag, initials, puzzle FROM scores WHERE game = ? AND survived = 1 AND puzzle > ? ORDER BY tag, puzzle LIMIT 20000').bind(game, puzzle - 400).all();
    const best = new Map(); let run = 0, last = null;
    for (const r of results) { run = last && last.tag === r.tag && last.puzzle === r.puzzle - 1 ? run + 1 : 1; last = r; const b = best.get(r.tag); if (!b || run >= b.points) best.set(r.tag, { initials: r.initials, points: Math.max(run, b?.points ?? 0), tag: r.tag }); }
    return [...best.values()].sort((a, b) => b.points - a.points).slice(0, 10);
  }
  const [where, args] = game === 'before-or-after' ? ['AND puzzle = ?', [puzzle]] : by === 'week' ? ['AND day > ?', [day() - 7]] : ['', []];
  // One line per player: their best, with the initials they used for it
  return (await db.prepare(`SELECT initials, MAX(points) AS points, tag FROM scores WHERE game = ? ${where} GROUP BY tag ORDER BY points DESC, MIN(id) LIMIT 10`).bind(game, ...args).all()).results;
}

/** Playing a run again can take longer than a free request may think for, so it's handed to a helper that's allowed more */
async function checked(env, tag, game, seed, moves) {
  const res = await env.CHECK.get(env.CHECK.idFromName(tag)).fetch('https://checker/', { method: 'POST', body: JSON.stringify([game, seed, moves]) }); if (res.status === 422) throw new BadRun(); if (!res.ok) throw new Error('checker'); return Number(await res.text());
}

async function post(db, game, run, env) {
  const { key, moves, seed } = run, initials = String(run.initials ?? '').toUpperCase();
  if (!/^[A-Z]{3}$/.test(initials) || typeof key !== 'string' || !/^[0-9a-f-]{36}$/.test(key)) throw new BadRun();
  if (RUDE.has(initials)) return [400, { error: 'Pick different initials.' }];
  const tag = (await sha(key)).slice(0, 12); // the browser's own ID is never stored, only this fingerprint of it
  const sent = await db.prepare('SELECT COUNT(*) AS n FROM scores WHERE tag = ? AND day = ?').bind(tag, day()).first('n');
  if (sent >= 100) return [400, { error: 'That’s a lot of scores for one day. Come back tomorrow.' }];
  let points, puzzle = null, survived = null, proof;
  if (game === 'before-or-after') {
    puzzle = Number(run.day); const now = day() - day(Date.UTC(2026, 0, 1)) + 1; // someone's "today" can be a day either side, and a waiting score a little older
    if (!Number.isInteger(puzzle) || puzzle > now + 1 || puzzle < now - 7 || !Array.isArray(moves)) throw new BadRun();
    const r = beforeOrAfter(puzzle, moves); points = r.points; survived = Number(r.survived); proof = `${game}:${puzzle}:${tag}`;
  } else { points = await checked(env, tag, game, seed, moves); proof = `${game}:${await sha(JSON.stringify([seed, moves]))}`; }
  if (!points) return [400, { error: 'There’s nothing to post yet.' }];
  const { meta } = await db.prepare('INSERT INTO scores (game, tag, initials, points, puzzle, survived, proof, day) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (proof) DO NOTHING').bind(game, tag, initials, points, puzzle, survived, proof, day()).run();
  return [200, { points, repeat: !meta.changes }];
}

/** Adds one to today's count. No cookies, no IDs, nothing about the visitor except the site that sent them. */
async function count(db, req) {
  const { page, event, from } = await body(req, 500), rows = [];
  if (/bot|crawl|spider|preview|headless|lighthouse/i.test(req.headers.get('user-agent') ?? 'bot')) return;
  if (PAGES.has(page)) { rows.push(['page', page]); if (typeof from === 'string' && /^[a-z0-9.-]{4,60}$/.test(from)) rows.push(['from', from]); const land = req.cf?.country; if (page === 'home' && land) rows.push(['country', land]); } else if (typeof event === 'string' && EVENTS.test(event)) rows.push(['click', event]);
  if (rows.length) await db.batch(rows.map(([kind, name]) => db.prepare('INSERT INTO visits VALUES (?, ?, ?, 1) ON CONFLICT DO UPDATE SET count = count + 1').bind(day(), kind, name)));
}

export { Checker };
export default {
  async fetch(req, env) {
    const url = new URL(req.url), origin = req.headers.get('origin'), ok = SITES.has(origin) || (env.TEST && /^http:\/\/localhost:\d+$/.test(origin ?? ''));
    const cors = { vary: 'Origin', 'cache-control': 'no-store', ...(ok ? { 'access-control-allow-origin': origin } : {}) }, json = (status, data) => Response.json(data, { status, headers: cors });
    try {
      const [, place, game, more] = url.pathname.split('/');
      if (place === 'stats') { await setUp(env.DB); return statsPage(req, env.DB, day(), sha, env.SETUP); }
      if (req.method === 'OPTIONS') return new Response(null, { headers: { ...cors, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });
      if (place === 'scores' && isGame(game) && !more) {
        await setUp(env.DB);
        if (req.method === 'GET') return json(200, { top: await top(env.DB, game, url) });
        if (req.method === 'POST' && ok) return json(...(await post(env.DB, game, await body(req, 1_500_000), env)));
      }
      if (place === 'count' && req.method === 'POST' && ok) { await setUp(env.DB); await count(env.DB, req); return new Response(null, { status: 204, headers: cors }); }
      return json(404, { error: 'Nothing here.' });
    } catch (e) {
      if (e instanceof BadRun) return json(422, { error: 'That run couldn’t be checked, so it wasn’t posted.' });
      console.error(e); return json(503, { error: 'Try again later.' });
    }
  },
};
