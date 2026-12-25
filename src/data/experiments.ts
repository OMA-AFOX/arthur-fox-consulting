import type { SecondaryProject } from './content';

/**
 * The experiments page.
 *
 * Each experiment is its own repo at github.com/OMA-AFOX/<slug>. Deploying this site copies the
 * repo's main branch to /experiments/<slug>/ (see scripts/pull-experiments.mjs, which reads the
 * slugs from this file). To add one: create the repo, put a 3:2 picture at
 * public/experiments-art/<slug>.jpg, add an entry here, then run `npm run deploy`.
 * Deploying also adds the picture people see when an experiment's link is shared.
 *
 * Not listed, but their repos are kept: life-in-weeks is being rebuilt. meanwhile was folded into overlap, and the-scale-of-money was dropped.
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

/** Things that live inside an experiment's own folder, such as a game's soundtrack */
const extra = ({ path, picture, ...rest }: Omit<Entry, 'slug'> & { path: string; picture: string }): SecondaryProject => ({
  ...rest,
  image: `experiments-art/${picture}.jpg`,
  url: `${import.meta.env.BASE_URL}experiments/${path}/`,
});

export const MUSIC = [
  { slug: 'teeth-and-neon', name: 'Teeth & Neon', outcome: 'Album, 10 songs', description: 'Pop with sharp edges, sung and rapped by a band of four foxes. Every song has its own stage and dance.' },
].map(card).concat([
  { path: 'tailwind/soundtrack', picture: 'tailwind-soundtrack', name: 'Tailwind: the soundtrack', outcome: 'Album, 61 tracks', description: 'A new tune for every level, from calypso and ska to Balkan brass and a spooky tango. A small program plays every note.' },
].map(extra));

export const VIDEO = [
  { path: 'teeth-and-neon/no-signal', picture: 'no-signal-video', name: 'No Signal', outcome: 'Music video, 3 minutes', description: 'Four foxes throw a phone in the river and drive north, into the lights. From the album Teeth & Neon.' },
].map(extra).concat([
  { slug: 'yieldseeker-video', name: 'YieldSeeker: put an agent on it', outcome: 'Film, 38 seconds', description: 'Meet the AI agents that look after your yield, your loans and your portfolio.' },
].map(card), [
  { path: 'tailwind/video', picture: 'tailwind-video', name: 'Tailwind: the launch video', outcome: 'Trailer, 55 seconds', description: 'Seven worlds and one very cross crow, filmed in the game. One tune passes from band to band as the worlds change.' },
].map(extra));

export interface Highlight {
  kind: string;
  name: string;
  line: string;
  cta: string;
  image: string;
  url: string;
  /** The part to keep in view when a narrow screen crops the sides */
  focus: string;
}

/**
 * The big pictures at the top of the page: the most finished things first, one slide each, with a mix of kinds near
 * the front. Things still under construction stay out. Pictures are 1600 × 782, at public/highlights/<path>.jpg
 */
export const HIGHLIGHTS: Highlight[] = [
  { path: 'tailwind', focus: '78%', kind: 'Game', name: 'Tailwind', line: 'A fox, seven worlds and a crow who stole the wind.', cta: 'Play' },
  { path: 'crows-deck', focus: '46%', kind: 'Game', name: 'The Crow’s Deck', line: 'A memory game against a crow who cheats at cards.', cta: 'Play' },
  { path: 'teeth-and-neon', focus: '46%', kind: 'Album', name: 'Teeth & Neon', line: 'Ten pop songs by a band of four foxes.', cta: 'Listen' },
  { path: 'overlap', focus: '88%', kind: 'App', name: 'Overlap', line: 'Find a meeting time that’s kind to every city.', cta: 'Open' },
  { path: 'the-last-lighthouse', focus: '66%', kind: 'New game', name: 'The Last Lighthouse', line: 'One lamp, a lot of ships, and a crow with a lantern of his own.', cta: 'Play' },
  { path: 'henhouse', focus: '36%', kind: 'Game', name: 'Henhouse', line: 'Creep when the farmer looks away. Freeze when he doesn’t.', cta: 'Play' },
  { path: 'yieldseeker-video', focus: '50%', kind: 'Video', name: 'YieldSeeker: put an agent on it', line: 'AI agents that look after your money while you sleep.', cta: 'Watch' },
  { path: 'ping', focus: '48%', kind: 'Game', name: 'Ping', line: 'It’s pitch black, you can only see by sonar, and something can hear you.', cta: 'Play' },
  { path: 'one-more-orbit', focus: '60%', kind: 'Game', name: 'One More Orbit', line: 'Let go at the right moment and sail to the next planet.', cta: 'Play' },
].map(({ path, ...rest }) => ({ ...rest, image: `highlights/${path}.jpg`, url: `${import.meta.env.BASE_URL}experiments/${path}/` }));

/** Games with more to them than a few minutes, of any kind */
export const CORE_GAMES = [
  { slug: 'tailwind', name: 'Tailwind', outcome: 'Platform game', description: 'Seven worlds and 56 levels. Run, jump and glide on a fox’s tail to win back the stolen winds.' },
  { slug: 'foxglove', name: 'Foxglove', outcome: 'Adventure, demo to play', description: 'A sunny valley, a thieving Crow King and a fox whose tail picks up whatever she dips it in.' },
  { slug: 'the-borrowed-crown', name: 'The Borrowed Crown', outcome: 'Role-playing game, under construction', description: 'Two childhood friends, a travelling theatre and an old crown that should have stayed lost.' },
  { slug: 'fox-brawl', name: 'Fox Brawl', outcome: 'Platform fighter', description: 'Five fighters from five of these experiments, and five stages that don’t keep still. For one to four, or two on one keyboard.' },
].map(card);

/** Games you can play in a few minutes */
export const CASUAL_GAMES = [
  { slug: 'the-last-lighthouse', name: 'The Last Lighthouse', outcome: 'Arcade game', description: 'You’re a fox with one lamp. Swing the light round to keep ships off the rocks, and see off the Crow King on night seven.' },
  { slug: 'crows-deck', name: 'The Crow’s Deck', outcome: 'Memory game', description: 'Remember the cards and find the pairs before your candles go out. The Crow King deals, and he cheats.' },
  {
    slug: 'henhouse',
    name: 'Henhouse',
    outcome: 'One-button stealth',
    description: 'Six raids, six places. Creep when the farmer looks away, hide behind a cow, and let the dog sleep.',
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
    outcome: 'History puzzle',
    description: 'Help the fox postmaster put stamps from history in order. Keep going, round after round, until your chances run out.',
  },
  {
    slug: 'ping',
    name: 'Ping',
    outcome: 'Sonar survival',
    description: 'A pitch-black sea cave. You’re a fox who can only see by sonar, and something else can hear it.',
  },
  { slug: 'one-more-orbit', name: 'One More Orbit', outcome: 'Timing game', description: 'Swing a fox’s rocket from planet to planet. Let go at the right moment, before the planet pulls you in.' },
  { slug: 'skyline', name: 'Skyline', outcome: 'Timing game', description: 'A fox works the crane. Tap to drop each floor, and anything hanging over the edge falls away.' },
].map(card);

/** Small tools that save you a bit of time */
export const EVERYDAY_APPS = [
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
  { slug: 'colour-press', name: 'Colour Press', outcome: 'Palette maker', description: 'Turn a photo into a colour palette. Copy the hex codes or save a swatch sheet, all on your device.' },
].map(card);

/** Apps about money, markets and crypto */
export const MONEY_APPS = [
  {
    slug: 'sizing-up',
    name: 'Sizing Up',
    outcome: 'Market sizes',
    description: 'The world’s biggest companies, coins, funds and metals in one ranking. Compare any two, such as Dogecoin and Nike.',
  },
  {
    slug: 'before-you-sign',
    name: 'Before You Sign',
    outcome: 'Crypto safety',
    description: 'Paste a transaction and see what it would let someone do, in plain English.',
  },
].map(card);
