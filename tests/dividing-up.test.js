import test from 'node:test';
import assert from 'node:assert/strict';
import { addMonths, balances, datesIn, evenly, month, readBackup } from '../public/experiments/dividing-up/calc.js';
test('repeats land on the right days', () => {
  assert.deepEqual(datesIn({ date: '2026-01-31', repeat: 'month' }, '2026-02'), ['2026-02-28']);
  assert.deepEqual(datesIn({ date: '2026-01-31', repeat: 'month' }, '2025-12'), []);
  assert.deepEqual(datesIn({ date: '2026-01-31', repeat: 'month', until: '2026-02-10' }, '2026-02'), []);
  assert.deepEqual(datesIn({ date: '2026-11-27', repeat: 'week' }, '2026-12'), ['2026-12-04', '2026-12-11', '2026-12-18', '2026-12-25']);
  assert.deepEqual(datesIn({ date: '2024-02-29', repeat: 'year' }, '2026-02'), ['2026-02-28']);
  assert.deepEqual(datesIn({ date: '2026-12-05' }, '2026-12'), ['2026-12-05']);
  assert.equal(addMonths('2026-01', -1), '2025-12'); assert.equal(addMonths('2026-12', 1), '2027-01');
});
test('splits always add up', () => { for (const [a, n] of [[1000, 3], [1, 2], [999, 7]]) { const p = evenly(a, [...Array(n).keys()]); assert.equal(Object.values(p).reduce((x, y) => x + y), a); } });
const people = [{ id: 'sam', name: 'Sam' }, { id: 'jo', name: 'Jo' }];
const E = [{ id: 'a', type: 'in', name: 'Pay', amt: 300000, date: '2026-10-01', repeat: 'month' }, { id: 'b', type: 'out', name: 'Rent', cat: 'home', amt: 100000, date: '2026-10-01', repeat: 'month', by: 'me', parts: { me: 50000, sam: 50000 } }, { id: 'c', type: 'out', name: 'Dinner', cat: 'out', amt: 9000, date: '2026-12-10', by: 'jo', parts: evenly(9000, ['me', 'sam', 'jo']) }, { id: 'd', type: 'out', name: 'Gym', cat: 'fun', amt: 4000, date: '2026-12-28' }];
test('only your share counts as spending', () => {
  const t = month(E, '2026-12', '2026-12-26');
  assert.equal(t.in, 300000); assert.equal(t.out, 57000); assert.equal(t.soon, 4000); assert.equal(t.left, 243000); assert.equal(t.groups.need, 50000); assert.equal(t.rows[0].e.name, 'Gym');
});
test('who owes whom', () => {
  assert.deepEqual(balances(E, [], people, '2026-12-26'), { sam: 150000, jo: -3000 });
  assert.deepEqual(balances(E, [{ who: 'sam', amt: -150000 }, { who: 'jo', amt: 3000 }], people, '2026-12-26'), { sam: 0, jo: 0 });
});
test('backups go round, and rubbish is refused', () => {
  const b = readBackup(JSON.stringify({ app: 'dividing-up', cur: 'GBP', entries: [...E, { id: 'x', name: 'bad', amt: 1.5, date: 'z' }], people, budgets: { home: 5, nope: 1 }, settled: [] }));
  assert.equal(b.entries.length, 4); assert.deepEqual(balances(b.entries, [], b.people, '2026-12-26'), { sam: 150000, jo: -3000 }); assert.deepEqual(b.budgets, { home: 5 });
  assert.equal(readBackup('{"app":"adding-up","items":[]}'), null);
});
