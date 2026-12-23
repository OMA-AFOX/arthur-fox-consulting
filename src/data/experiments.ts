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

const card = ({ slug, ...rest }: Entry): SecondaryProject => ({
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
  { slug: 'one-more-orbit', name: 'One More Orbit', outcome: 'Gravity arcade', description: 'Fly past planets using gravity and a tiny fuel tank. How far can you get?' },
  { slug: 'dead-reckoning', name: 'Dead Reckoning', outcome: 'Map memory', description: 'Remember the pin. The map turns and zooms. Can you put it back in the right spot?' },
  { slug: 'the-last-lighthouse', name: 'The Last Lighthouse', outcome: 'Coastal rescue', description: 'Guide ships through the reef with one beam. Every ship in the dark drifts towards danger.' },
  { slug: 'skyline', name: 'Skyline', outcome: 'Timing game', description: 'Tap to drop each floor. Every overhang falls away, leaving a narrower target for the next one.' },
].map(card);

export const APPS = [
  {
    slug: 'worth-automating',
    name: 'Worth Automating?',
    outcome: 'Calculator',
    description: 'List your team’s repetitive tasks and see which are worth automating first.',
  },
  {
    slug: 'overlap',
    name: 'Overlap',
    outcome: 'Time zones',
    description: 'Find a meeting time that suits every city, on a globe that shows who’s awake.',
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
    description: 'Paste a transaction and see what it would let someone do, in plain English.',
  },
  { slug: 'life-in-weeks', name: 'Life in Weeks', outcome: 'Personal calendar', description: 'See your life a week at a time. Mark the days that mattered and explore the years ahead.' },
  { slug: 'meanwhile', name: 'Meanwhile', outcome: 'Living globe', description: 'Spin the globe, move through a day and find out who’s waking up on the other side.' },
  { slug: 'the-scale-of-money', name: 'The Scale of Money', outcome: 'Visual calculator', description: 'Zoom from a dollar to a trillion. See how long it would take to earn, spend or count it.' },
  { slug: 'colour-press', name: 'Colour Press', outcome: 'Palette maker', description: 'Turn a photo into a colour palette. Copy the hex codes or save a swatch sheet, all on your device.' },
].map(card);