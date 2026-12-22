// Copies the main branch of every experiment repo into dist/experiments/<slug>/.
// Runs after `vite build`. The slugs come from src/data/experiments.ts.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';

const OWNER = 'https://github.com/OMA-AFOX';
const slugs = [...readFileSync('src/data/experiments.ts', 'utf8').matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]);
if (!slugs.length) throw new Error('No experiments found in src/data/experiments.ts');

// Things visitors don't need
const skip = (path) => /^(\.git.*|README\.md|package(-lock)?\.json|node_modules|.*\.test\.m?js)$/.test(basename(path));

const work = mkdtempSync(join(tmpdir(), 'experiments-'));
try {
  for (const slug of slugs) {
    const from = join(work, slug), to = join('dist', 'experiments', slug);
    execFileSync('git', ['clone', '--quiet', '--depth', '1', '--branch', 'main', `${OWNER}/${slug}`, from], { stdio: 'inherit' });
    if (!existsSync(join(from, 'index.html'))) throw new Error(`${slug} has no index.html`);
    rmSync(to, { recursive: true, force: true });
    cpSync(from, to, { recursive: true, filter: (path) => path === from || !skip(path) });
    console.log(`experiments/${slug}/`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
