import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import * as fast from '../src/fast-cave.js';
import { BadRun, isGame, randomSource, replay } from '../src/replay.js';
import * as hard from '../src/rules/tailwind.js';
import * as slow from '../src/rules/cave.js';

const runs = readdirSync(new URL('./runs', import.meta.url)).map((f) => JSON.parse(readFileSync(new URL(`./runs/${f}`, import.meta.url))));
const score = (r) => replay(r.game, r.seed, r.moves);

test('real runs, recorded from the games, get the score the player saw', () => { assert.equal(runs.length, 16); for (const r of runs) assert.equal(score(r), r.points, r.game); });

test('the fast caves are the same caves', () => {
  for (let seed = 1; seed < 250; seed++) {
    const a = randomSource(seed), b = randomSource(seed), s = slow.makeCave(a), f = fast.makeCave(b), at = ([x, y]) => y * 64 + x;
    assert.deepEqual([...f.map], s.map.flat()); assert.deepEqual([f.start, f.exit, ...f.spots], [s.start, s.exit, ...s.spots].map(at)); assert.equal(a(), b());
    assert.deepEqual([...fast.distances(f.map, f.start)], slow.distances(s.map, s.start).flat());
    for (let i = 0; i < 30; i++) { const x = (i * 7.31) % 64, y = (i * 3.77) % 44; assert.equal(fast.rock(f.map, x, y) > 0.5, slow.rock(s.map, x, y) > 0.5); }
  }
});

test('made-up and broken runs are refused, and never crash or hang', () => {
  for (const r of runs) {
    { let same = true; try { same = replay(r.game, (r.seed + 1) % 4294967296, r.moves) === r.points; } catch (e) { assert.ok(e instanceof BadRun); same = false; } if (r.game !== "skyline" && !r.game.startsWith("tailwind")) assert.ok(!same, `${r.game} with another seed`); }
    for (const moves of [null, 'x', [null], [[-1, 1]], [[1e9, 1]], [['a', 'b', 'c']], [[0, 'p'], [0, 'p']], [[5, 1], [4, 0]], [{}], [NaN], [[1, 0, 9, 9, 9]], Array(60001).fill([0, 1])]) {
      { let p = 0; try { p = replay(r.game, r.seed, moves); } catch (e) { assert.ok(e instanceof BadRun, `${r.game} ${e}`); } assert.equal(p, 0, r.game); }
    }
    for (const seed of [-1, 1.5, '7', null, 2 ** 32]) assert.throws(() => replay(r.game, seed, r.moves), BadRun);
  }
  assert.ok(replay('henhouse', 5, []) === 0, 'never moving means dawn comes and no hens');
});

test('the copied games are the ones the players have', { skip: !existsSync(new URL('../../../exp', import.meta.url)) }, () => { for (const [ours, theirs] of [['tailwind/game.js', 'tailwind/game.js'], ['tailwind/levels.js', 'tailwind/levels.js'], ['tailwind/build.js', 'tailwind/build.js'], ['tailwind/casts.js', 'tailwind/casts.js'], ...[1, 2, 3, 4, 5, 6, 7].map((n) => [`tailwind/worlds/${n}.js`, `tailwind/worlds/${n}.js`]), ['crows-deck.js', 'crows-deck/rules.js'], ['one-more-orbit.js', 'one-more-orbit/rules.js'], ['skyline.js', 'skyline/rules.js'], ['henhouse.js', 'henhouse/rules.js'], ['events.js', 'before-or-after/events.js'], ['game.js', 'before-or-after/game.js'], ['the-last-lighthouse.js', 'the-last-lighthouse/rules.js'], ['foxtrot.js', 'foxtrot/rules.js']]) assert.equal(readFileSync(new URL(`../src/rules/${ours}`, import.meta.url), 'utf8'), readFileSync(new URL(`../../../exp/${theirs}`, import.meta.url), 'utf8'), ours); });

test('hard runs of Tailwind are played by the hard rules', () => {
  let won = 0;
  for (const q of runs) {
    if (!/^tailwind-\d+$/.test(q.game)) continue;
    const s = hard.again(hard.LEVELS[Number(q.game.slice(9)) - 1], q.moves, 18001, null, true); let p = 0;
    try { p = replay(`${q.game}-hard`, q.seed, q.moves); } catch (e) { assert.ok(e instanceof BadRun); }
    assert.equal(p > 0, Boolean(s.won)); if (s.won) won++;
  }
  assert.ok(won, 'at least one clean run counts');
  assert.ok(isGame('tailwind-56-hard')); assert.ok(!isGame('tailwind-57-hard')); assert.ok(!isGame('tailwind-1-harder'));
});
