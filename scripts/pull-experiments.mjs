// Copies the main branch of every experiment repo into dist/experiments/<slug>/.
// Runs after `vite build`. The slugs come from src/data/experiments.ts.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';

const OWNER = 'https://github.com/OMA-AFOX';
const entries = [...readFileSync('src/data/experiments.ts', 'utf8').matchAll(/\{\s*slug: '([a-z0-9-]+)',\s*name: '([^']+)',[^}]*?description: '([^']+)'/g)];
const slugs = entries.map((m) => m[1]);
if (!slugs.length) throw new Error('No experiments found in src/data/experiments.ts');

// Things visitors don't need
const skip = (path) => /^(\.git.*|.*\.md|design|package(-lock)?\.json|node_modules|.*\.test\.m?js)$/.test(basename(path));

// What people see when they share a link to an experiment
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
function addPreview(file, [, slug, name, description]) {
  const html = readFileSync(file, 'utf8');
  if (html.includes('og:title')) return;
  if (!html.includes('</title>')) throw new Error(`${slug} has no title`);
  const tags = { 'og:type': 'website', 'og:site_name': 'Arthur Fox', 'og:title': name, 'og:description': description, 'og:url': `https://afox.im/experiments/${slug}/`, 'og:image': `https://afox.im/experiments-art/${slug}.jpg` };
  const meta = Object.entries(tags).map(([k, v]) => `<meta property="${k}" content="${escape(v)}" />`).join('\n');
  writeFileSync(file, html.replace('</title>', () => `</title>\n${meta}\n<meta name="twitter:card" content="summary_large_image" />`));
}

// The games share one scoreboard button, kept in scores/client.js
const scoresUrl = /SCORES_URL = '([^']*)'/.exec(readFileSync('src/data/scores.ts', 'utf8'))[1];
const scoreboard = readFileSync('scores/client.js', 'utf8').replace('__SCORES_URL__', scoresUrl);

const work = mkdtempSync(join(tmpdir(), 'experiments-'));
try {
  for (const entry of entries) {
    const slug = entry[1];
    const from = join(work, slug), to = join('dist', 'experiments', slug);
    execFileSync('git', ['clone', '--quiet', '--depth', '1', '--branch', 'main', `${OWNER}/${slug}`, from], { stdio: 'inherit' });
    if (!existsSync(join(from, 'index.html'))) throw new Error(`${slug} has no index.html`);
    rmSync(to, { recursive: true, force: true });
    cpSync(from, to, { recursive: true, filter: (path) => path === from || !skip(path) });
    if (existsSync(join(to, 'scores.js')) && scoresUrl) writeFileSync(join(to, 'scores.js'), scoreboard);
    addPreview(join(to, 'index.html'), entry);
    console.log(`experiments/${slug}/`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
