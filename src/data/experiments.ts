import type { SecondaryProject } from './content';

/**
 * The experiments page.
 *
 * Each experiment is its own repo at github.com/OMA-AFOX/<slug>. Deploying this site copies the
 * repo's main branch to /experiments/<slug>/ (see scripts/pull-experiments.mjs, which reads the
 * slugs from this file). To add one: create the repo, put a 3:2 picture at
 * public/experiments-art/<slug>.jpg, add an entry here, then run `npm run deploy`.
 */
interface Entry {
  slug: string;
  name: string;
  outcome: string;
  description: string;
}

const card = ({ slug, ...rest }: Entry): Omit<SecondaryProject, 'category'> => ({
  ...rest,
  image: `experiments-art/${slug}.jpg`,
  url: `${import.meta.env.BASE_URL}experiments/${slug}/`,
});

export const GAMES = [
  {
    slug: 'henhouse',
    name: 'Henhouse',
    outcome: 'One-button stealth',
    description: 'You’re a fox. Creep when the farmer looks away, and freeze when his torch comes round.',
  },
  {
    slug: 'block-builder',
    name: 'Block Builder',
    outcome: 'Fast puzzle',
    description: 'Twelve seconds to pack the best-paying transactions into an Ethereum block.',
  },
  {
    slug: 'before-or-after',
    name: 'Before or After',
    outcome: 'Daily history puzzle',
    description: 'Put eight events from history in the right order. There’s a new puzzle every day.',
  },
  {
    slug: 'ping',
    name: 'Ping',
    outcome: 'Sonar survival',
    description: 'A pitch-black sea cave. You can only see by sonar, and something else can hear it.',
  },
].map(card);

export const APPS = [
  {
    slug: 'worth-automating',
    name: 'Worth Automating?',
    outcome: 'Calculator',
    description: 'See what a repetitive task costs you a year, and how soon automating it pays off.',
  },
  {
    slug: 'overlap',
    name: 'Overlap',
    outcome: 'Time zones',
    description: 'Slide across the day to find a meeting time that suits every city.',
  },
  {
    slug: 'card-shot',
    name: 'Card Shot',
    outcome: 'Picture tool',
    description: 'Turn a screenshot into a neat picture for a website or post. Nothing gets uploaded.',
  },
  {
    slug: 'before-you-sign',
    name: 'Before You Sign',
    outcome: 'Crypto safety',
    description: 'Paste a transaction and read what it would let someone do, in plain English.',
  },
].map(card);
