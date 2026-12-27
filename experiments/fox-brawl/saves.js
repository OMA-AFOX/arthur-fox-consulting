// What Fox Brawl keeps: how you like a match set up, your best Gauntlet times, and a Gauntlet you're part way through.
// Times from two saves are added together, best first, so opening an old one can't lose anything.
import { keeping } from './keeping.js';
import { STAGES } from './stages.js';
const ORDER = ['glider', 'knight', 'badger', 'singer', 'crow'], LEVELS = ['easy', 'normal', 'hard'], num = (v, lo, hi) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : lo), who = (id) => ORDER.includes(id), stage = (s) => Object.hasOwn(STAGES, s);
export const SETUP = { slots: [['you', 'glider'], ['normal', 'badger'], ['off', 'knight'], ['off', 'crow']], stage: 'island', tricks: true, lives: 3, runner: 'glider' };
const KINDS = [['you', ...LEVELS], [...LEVELS, 'two', 'bag'], ['off', ...LEVELS], ['off', ...LEVELS]];
export function tidy(v) {
  if (!v.setup && !v.best && !v.run) return null; const s = v.setup ?? {}, best = {}; for (const id of ORDER) { const t = v.best?.[id]; if (typeof t === 'number' && t > 0 && t < 360000) best[id] = t; }
  const setup = { slots: SETUP.slots.map(([k, id], i) => { const q = s.slots?.[i]; return Array.isArray(q) && KINDS[i].includes(q[0]) && who(q[1]) ? [q[0], q[1]] : [k, id]; }), stage: stage(s.stage) ? s.stage : SETUP.stage, tricks: s.tricks !== false, lives: s.lives ? Math.floor(num(s.lives, 1, 5)) : 3, runner: who(s.runner) ? s.runner : SETUP.runner };
  const r = v.run, good = r && who(r.id) && Array.isArray(r.rounds) && r.rounds.length >= 4 && r.rounds.length <= 6 && r.rounds.every((q) => q && who(q.id) && LEVELS.includes(q.level) && stage(q.stage)) && Number.isInteger(r.n) && r.n >= 0 && r.n < r.rounds.length;
  return { setup, best, run: good ? { id: r.id, n: r.n, frames: Math.floor(num(r.frames, 0, 1e8)), tries: Math.floor(num(r.tries, 0, 9999)), rounds: r.rounds.map((q) => ({ id: q.id, level: q.level, stage: q.stage, ...(q.boss === true ? { boss: true, coat: q.coat === 1 ? 1 : 0 } : {}) })) } : null };
}
export const keep = keeping({ game: 'fox-brawl', key: 'fox-brawl-save', tidy });
/** Everything kept so far. Before 27 December 2026 the setup and the times were kept apart, so those are picked up too */
export function load() { const now = keep.read(); if (now) return now; const old = (k) => { try { return JSON.parse(localStorage.getItem(`fox-brawl-${k}`)); } catch { return null; } }; return tidy({ setup: old('setup') ?? SETUP, best: old('gauntlet') ?? {} }); }
export function add(a, b) { const best = { ...a.best }; for (const [id, t] of Object.entries(b.best)) best[id] = Math.min(best[id] ?? 1e9, t); return { setup: a.setup, best, run: a.run ?? b.run }; }
export const same = (a, b) => JSON.stringify([ORDER.map((i) => a.best[i]), a.run]) === JSON.stringify([ORDER.map((i) => b.best[i]), b.run]);
