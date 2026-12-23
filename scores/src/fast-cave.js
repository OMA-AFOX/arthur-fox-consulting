// The same caves as rules/cave.js, made many times faster so a run can be checked within Cloudflare's free time limit.
// test/replay.test.mjs checks the two always agree.
export const COLS = 64, ROWS = 44; const SIZE = COLS * ROWS, STEPS = [1, -1, COLS, -COLS], queue = new Int32Array(SIZE);

/** Steps to each open cell from `from`, or -1. The edge is always rock, so there's no need to check for it. */
export function distances(map, from, dist = new Int16Array(SIZE).fill(-1)) {
  let head = 0, tail = 1; queue[0] = from; dist[from] = 0;
  while (head < tail) { const c = queue[head++], d = dist[c] + 1; for (let k = 0; k < 4; k++) { const n = c + STEPS[k]; if (!map[n] && dist[n] < 0) { dist[n] = d; queue[tail++] = n; } } }
  distances.reached = tail; return dist;
}

export function makeCave(rand) {
  for (let attempt = 0; attempt < 60; attempt++) {
    let map = new Uint8Array(SIZE), next = new Uint8Array(SIZE);
    for (let y = 0, c = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++, c++) map[c] = x < 2 || y < 2 || x > COLS - 3 || y > ROWS - 3 || rand() < 0.44 ? 1 : 0;
    for (let pass = 0; pass < 5; pass++) {
      next.fill(1); // the outer ring always has at least five walls around it
      for (let y = 1; y < ROWS - 1; y++) for (let x = 1, c = y * COLS + 1; x < COLS - 1; x++, c++) next[c] = map[c - COLS - 1] + map[c - COLS] + map[c - COLS + 1] + map[c - 1] + map[c] + map[c + 1] + map[c + COLS - 1] + map[c + COLS] + map[c + COLS + 1] >= 5 ? 1 : 0;
      [map, next] = [next, map];
    }
    const seen = new Uint8Array(SIZE); let most = 0, keep = null;
    for (let c = 0; c < SIZE; c++) { if (map[c] || seen[c]) continue; const d = distances(map, c), n = distances.reached; for (let i = 0; i < n; i++) seen[queue[i]] = 1; if (n > most) { most = n; keep = d; } }
    if (most < SIZE * 0.3) continue;
    for (let c = 0; c < SIZE; c++) map[c] = keep[c] >= 0 ? 0 : 1;
    const roomy = new Uint8Array(SIZE), spots = [];
    for (let c = COLS; c < SIZE - COLS; c++) if (!map[c] && !(map[c - COLS - 1] | map[c - COLS] | map[c - COLS + 1] | map[c - 1] | map[c + 1] | map[c + COLS - 1] | map[c + COLS] | map[c + COLS + 1])) { roomy[c] = 1; spots.push(c); }
    if (spots.length < 40) continue;
    const furthest = (from) => { const d = distances(map, from); let best = from, far = -1; for (const c of spots) if (d[c] > far) { far = d[c]; best = c; } return best; };
    const start = furthest(spots[0]); return { map, start, exit: furthest(start), spots };
  }
  throw new Error('No cave found');
}

export function rock(map, x, y) {
  const fx = x - 0.5, fy = y - 0.5, ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy, c = iy * COLS + ix;
  if (ix < 0 || iy < 0 || ix > COLS - 2 || iy > ROWS - 2) return 1;
  return (map[c] * (1 - u) + map[c + 1] * u) * (1 - v) + (map[c + COLS] * (1 - u) + map[c + COLS + 1] * u) * v;
}
