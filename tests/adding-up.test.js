import test from 'node:test';
import assert from 'node:assert/strict';
import { checks, index, number, readBackup, stress, totals, worth } from '../public/experiments/adding-up/calc.js';
const P = index([['s', 'AAPL', 'Apple', 200, 1, 25, 0], ['m', 'GOLD', 'Gold', 3110.34768, 1, 0, 0], ['e', 'VOO', 'Vanguard S&P 500', 600, 1, 0, 0]]), FX = { USD: 1, GBP: 0.8 };
const list = [{ id: 1, k: 'stocks', name: 'Apple', live: 's-AAPL', qty: 10 }, { id: 2, k: 'commodities', name: 'Gold', live: 'm-GOLD', qty: 10, unit: 'g' }, { id: 3, k: 'cash', name: 'Savings', value: 800, cur: 'GBP', rate: 4 }, { id: 4, k: 'debt', name: 'Card', value: 400, cur: 'GBP', rate: 20 }, { id: 5, k: 'property', name: 'Flat', value: 80000, cur: 'GBP' }];
const money = (n) => `$${Math.round(n)}`, near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} ${b}`);
test('each kind of holding is valued', () => {
  near(worth(list[0], P, FX), 2000); near(worth(list[1], P, FX), 1000); near(worth(list[2], P, FX), 1000);
  assert.equal(worth({ live: 's-GONE', qty: 1 }, P, FX), null); assert.equal(worth({ live: 's-GONE', qty: 2, price: 5 }, P, FX), 10); assert.equal(worth({ value: 1, cur: 'XXX' }, P, FX), null);
});
test('totals add up', () => {
  const t = totals(list, P, FX);
  near(t.assets, 104000); near(t.debts, 500); near(t.net, 103500); near(t.day, 400); near(t.income, 40); near(t.interest, 100);
  near(Object.values(t.access).reduce((a, b) => a + b), t.assets); near(Object.values(t.by).reduce((a, b) => a + b), t.assets);
});
test('a bad year moves only what you own, and debts stay', () => { const s = stress(totals(list, P, FX), { stocks: -50, property: -10, bonds: -90 }); near(s.change, -11000); near(s.net, 92500); });
test('checks say true things', () => {
  const c = checks([...list, { id: 6, k: 'stocks', name: 'Vanguard S&P 500', live: 'e-VOO', qty: 1 }], P, FX, { spend: 500, money, now: 0 }).map((x) => x.title);
  assert.ok(c.includes('Your cash would last 2 months')); assert.ok(c.includes('You own Apple twice')); assert.ok(c.includes('Card costs 20% while your cash earns up to 4%'));
  assert.ok(c.some((x) => x.startsWith('Apple is 2%'))); assert.deepEqual(checks([], P, FX, { money }), []);
});
test('numbers as people type them', () => { assert.equal(number('£1,250.50'), 1250.5); assert.equal(number(''), null); assert.equal(number('abc'), null); assert.equal(number('-5'), null); });
test('backups go round, and rubbish is refused', () => {
  const b = readBackup(JSON.stringify({ app: 'adding-up', cur: 'GBP', items: [...list, { k: 'nope', name: 'x', value: 1, cur: 'USD' }, { k: 'cash', name: 'x', value: 'NaN', cur: 'USD' }], targets: { stocks: 60, bad: 3 }, days: [['2026-12-26', 5], ['x', 1]] }));
  assert.equal(b.items.length, 5); near(totals(b.items, P, FX).net, 103500); assert.deepEqual(b.targets, { stocks: 60 }); assert.equal(b.days.length, 1);
  assert.equal(readBackup('hello'), null); assert.equal(readBackup('{}'), null);
});
