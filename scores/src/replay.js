// Plays a run again from its starting number and the player's moves, and returns the real score.
// The page never gets to say what it scored. Each function must match the game's own rules.
import { COLS, distances, makeCave, rock } from './fast-cave.js';
import { EVENTS } from './rules/events.js';
import { play as placeAll } from './rules/game.js';
import { play as sneak } from './rules/henhouse.js';
import { makeGame } from './rules/crows-deck.js';
import { replay as leadHome } from './rules/foxtrot.js';
import { play } from './rules/one-more-orbit.js';
import { LONGEST, play as keepWatch } from './rules/the-last-lighthouse.js';
import { tower } from './rules/skyline.js';
import { LEVELS, again } from './rules/tailwind.js';

export class BadRun extends Error {}
const check = (ok) => { if (!ok) throw new BadRun(); };
const int = (n, lo, hi) => { check(Number.isSafeInteger(n) && n >= lo && n <= hi); return n; };
export const randomSource = (seed) => () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296; };
const DT = 1 / 60, HOUR = 60 * 60 * 60; // steps in an hour, longer than anyone plays

/** moves: [step, 1 or 0] each time the button goes down or up */
/** moves: [step, held] whenever the button changes */
function henhouse(seed, moves) { let last = -1; for (const m of moves) { last = int(m?.[0], last + 1, HOUR); int(m[1], 0, 1); } const points = sneak(seed, moves); check(points >= 0); return points; }

/** moves: [step, 'p'] for a ping, [step, x, y] when the steering changes (hundredths) */
function ping(seed, moves) {
  const random = randomSource(seed), REST = 0.55;
  let level = 1, map, me, vx, vy, beasts, exit, rest, next = 0, t = 0, wx = 0, wy = 0;
  const wall = (x, y) => rock(map, x, y) > 0.5, r = 0.36, q = r * 0.7;
  const AROUND = [[r, 0], [-r, 0], [0, r], [0, -r], [q, q], [-q, q], [q, -q], [-q, -q]], clear = (x, y) => !AROUND.some(([a, b]) => wall(x + a, y + b));
  const middle = (c) => ({ x: (c % COLS) + 0.5, y: Math.floor(c / COLS) + 0.5 }), cell = (o) => Math.floor(o.y) * COLS + Math.floor(o.x);
  const dive = () => {
    const cave = makeCave(random); map = cave.map; me = middle(cave.start); exit = middle(cave.exit); rest = 0; vx = vy = 0;
    const from = distances(map, cave.start), far = cave.spots.filter((c) => from[c] > 16);
    beasts = Array.from({ length: Math.min(5, 1 + Math.floor(level / 2)) }, () => { return { ...middle(far[Math.floor(random() * far.length)] ?? cave.exit), path: null, wander: random() * 7, calm: 0 }; });
  };
  const swim = (b) => {
    let dx, dy, speed;
    if (b.path) {
      const at = cell(b), here = b.path[at]; let to = at, low = here;
      for (const n of [at + 1, at - 1, at + COLS, at - COLS]) { const d = b.path[n]; if (d >= 0 && d < low) { low = d; to = n; } }
      const goal = here === 0 ? b.goal : middle(to);
      dx = goal.x - b.x; dy = goal.y - b.y; speed = Math.min(4.2, 2.5 + level * 0.22);
      if (here === 0 && Math.hypot(dx, dy) < 0.15) { b.calm += DT; dx = dy = 0; if (b.calm > 2) b.path = null; }
    } else { b.wander += (random() - 0.5) * DT * 5; dx = Math.cos(b.wander); dy = Math.sin(b.wander); speed = 0.9; }
    const len = Math.hypot(dx, dy) || 1, step = Math.min(speed * DT, b.path ? len : 9), nx = b.x + (dx / len) * step, ny = b.y + (dy / len) * step;
    if (!wall(nx, ny)) { b.x = nx; b.y = ny; } else b.wander += 2;
  };
  dive();
  for (; t < HOUR; t++) {
    rest = Math.max(0, rest); let steered = false;
    while (next < moves.length && moves[next]?.[0] === t) {
      const m = moves[next++];
      if (m[1] === 'p') {
        check(rest <= 0 && !steered); rest = REST;
        const heard = distances(map, cell(me));
        for (const b of beasts) { const d = heard[cell(b)]; if (d >= 0 && d < 22) { b.path = heard; b.calm = 0; b.goal = { x: me.x, y: me.y }; } }
      } else { check(!steered); steered = true; wx = int(m[1], -100, 100) / 100; wy = int(m[2], -100, 100) / 100; check(Math.hypot(wx, wy) < 1.02); }
    }
    check(next >= moves.length || moves[next]?.[0] > t);
    rest = Math.max(0, rest - DT);
    vx += (wx * 4.6 - vx) * Math.min(1, DT * 5); vy += (wy * 4.6 - vy) * Math.min(1, DT * 5);
    const nx = me.x + vx * DT, ny = me.y + vy * DT;
    if (clear(nx, me.y)) me.x = nx; else vx = 0;
    if (clear(me.x, ny)) me.y = ny; else vy = 0;
    for (const b of beasts) { swim(b); if (Math.hypot(b.x - me.x, b.y - me.y) < 0.85) return level; }
    if (Math.hypot(exit.x - me.x, exit.y - me.y) < 1.1) { level++; dive(); }
  }
  throw new BadRun();
}

const SHAPES = [['1'], ['11'], ['111'], ['11', '10'], ['11', '11'], ['111', '010'], ['110', '011'], ['111', '100'], ['1111'], ['111', '111'], ['111', '100', '100']], WEIGHT = [2, 3, 3, 3, 3, 2, 2, 3, 2, 2, 1];
/** moves: [block, milliseconds, piece, column, row], or [block, milliseconds, piece, 'r'] to turn one */
function blockBuilder(seed, moves) {
  const random = randomSource(seed), turn = (m) => Array.from({ length: m[0].length }, (_, x) => m.map((row) => row[x]).reverse().join(''));
  const make = () => { let roll = random() * WEIGHT.reduce((a, b) => a + b), i = 0; while ((roll -= WEIGHT[i]) > 0) i++; let shape = SHAPES[i]; for (let n = Math.floor(random() * 4); n > 0; n--) shape = turn(shape); const rate = [1, 1, 2, 2, 3, 4][Math.floor(random() * 6)]; return { shape, fee: (shape.join('').split('1').length - 1) * rate * 5 + Math.floor(random() * 5) }; };
  const pool = Array.from({ length: 4 }, make); let block = 1, at = -1, grid = Array(36).fill(0), fees = 0, total = 0;
  for (const m of moves) {
    const b = int(m?.[0], block, 5); if (b > block) { block = b; at = -1; grid.fill(0); fees = 0; }
    at = int(m[1], at + 1, 12500); const i = int(m[2], 0, 3), tx = pool[i];
    check(!grid.every(Boolean));
    if (m[3] === 'r') { tx.shape = turn(tx.shape); continue; }
    const col = int(m[3], -3, 6), row = int(m[4], -3, 6);
    tx.shape.forEach((line, y) => [...line].forEach((c, x) => { if (c !== '1') return; const X = col + x, Y = row + y; check(X >= 0 && Y >= 0 && X < 6 && Y < 6 && !grid[Y * 6 + X]); grid[Y * 6 + X] = 1; }));
    fees += tx.fee; total += tx.fee; pool[i] = make(); if (grid.every(Boolean)) total += fees;
  }
  return total;
}

function skyline(seed, moves) { const s = tower(seed); for (const t of moves) check(!s.over && s.drop(t)); check(s.over); return s.level; }
/** moves: the step of each tap */
function oneMoreOrbit(seed, moves) { let last = -1; for (const t of moves) last = int(t, last + 1, HOUR); const points = play(seed, moves); check(points >= 0); return points; }
/** moves: [step, direction, lamp turned up] when those change, or [step, 'k', offer] at dawn */
function lastLighthouse(seed, moves) { let last = -1; for (const m of moves) { last = int(m?.[0], last, LONGEST); check(m.length === 3); int(m[2], 0, 2); if (m[1] !== 'k') int(m[1], 0, 719); } const points = keepWatch(seed, moves); check(points >= 0); return points; }
/** moves: [step, way] for each turn: 0 up, 1 right, 2 down, 3 left */
function foxtrot(seed, moves) { let last = -1; for (const m of moves) { check(m?.length === 2); last = int(m[0], last + 1, 40000); int(m[1], 0, 3); } const g = leadHome(seed, moves); check(g); return g.score; }
/** moves: the place of each card turned over */
function crowsDeck(seed, moves) { check(moves.length < 5000); const g = makeGame(seed); g.deal(); for (const m of moves) { const r = g.pick(int(m, 0, 23)); check(r); if (r.won) g.deal(); } check(g.over); return g.score; }

/** moves: the gap chosen for each event, round after round */
function beforeOrAfter(seed, moves) { const points = placeAll(EVENTS, seed, moves); check(points >= 0); return points; }

/** moves: [step, buttons] whenever the buttons change. The score is the time in sixtieths of a second, so lower is better. */
function tailwind(level, moves, hard) { let last = -1; for (const m of moves) { last = int(m?.[0], last + 1, 18000); int(m[1], 0, 15); } const s = again(LEVELS[level], moves, 18001, null, hard); check(s.won && s.used === moves.length); return s.t - s.won; }

const GAMES = { henhouse, ping, 'before-or-after': beforeOrAfter, 'block-builder': blockBuilder, skyline, 'crows-deck': crowsDeck, 'one-more-orbit': oneMoreOrbit, 'the-last-lighthouse': lastLighthouse, foxtrot };
export const isGame = (g) => Object.hasOwn(GAMES, g) || g === 'tailwind' || /^tailwind-world-[2-7]$/.test(g) || tailwindLevel(g) > 0;
/** The level a board belongs to, from 1, or 0 if it isn't one of Tailwind's levels. Each level has a second board, ending in `-hard`, for hard mode: three hearts and no checkpoints */
export const tailwindLevel = (g) => { const n = Number(/^tailwind-([1-9]\d?)(-hard)?$/.exec(g)?.[1] ?? 0); return n <= LEVELS.length ? n : 0; };
export function replay(game, seed, moves) { check(Array.isArray(moves) && moves.length <= 60000); try { int(seed, 0, 4294967295); if (tailwindLevel(game)) return tailwind(tailwindLevel(game) - 1, moves, game.endsWith('-hard')); return GAMES[game](int(seed, 0, 4294967295), moves); } catch (e) { throw e instanceof BadRun ? e : new BadRun(); } }
