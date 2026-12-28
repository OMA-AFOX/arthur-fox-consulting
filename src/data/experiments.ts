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
  /** A small label on the picture, such as "Under construction" */
  tag?: string;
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
  { path: 'teeth-and-neon/music-video', picture: 'teeth-and-neon-video', name: 'Teeth & Neon', outcome: 'Music video, 3 minutes', description: 'A city locks its doors and hangs up a NO FOXES sign. Four foxes come in anyway. The title track of the album.' },
].map(extra).concat([
  { slug: 'yieldseeker-video', name: 'YieldSeeker: put an agent on it', outcome: 'Film, 38 seconds', description: 'Meet the AI agents that look after your yield, your loans and your portfolio.' },
].map(card), [
  { path: 'tailwind/video', picture: 'tailwind-video', name: 'Tailwind: the launch video', outcome: 'Trailer, 55 seconds', description: 'Seven worlds and one very cross crow, filmed in the game. One tune passes from band to band as the worlds change.' },
].map(extra));

export interface Highlight {
  /** One of the four tags used by the buttons further up the page, and nothing else */
  kind: 'App' | 'Game' | 'Music' | 'Video';
  name: string;
  line: string;
  cta: string;
  image: string;
  url: string;
  /** The part to keep in view when a narrow screen crops the sides */
  focus: string;
}

/**
 * The big pictures at the top of the page: the most polished things first, one slide each, with no two of the same kind
 * of thing side by side near the front. A demo is fine if its button says so. Pictures are 1600 × 782, at
 * public/highlights/<picture, or path>.jpg, with room at the bottom left for the words.
 */
const highlights: (Omit<Highlight, 'image' | 'url'> & { path: string; picture?: string })[] = [
  { path: 'tailwind', focus: '63%', kind: 'Game', name: 'Tailwind', line: 'A fox, seven worlds and a crow who stole the wind.', cta: 'Play' },
  { path: 'foxglove', focus: '80%', kind: 'Game', name: 'Foxglove', line: 'A sunny valley, a thieving Crow King and a very handy tail.', cta: 'Play the demo' },
  { path: 'teeth-and-neon/no-signal', picture: 'no-signal', focus: '50%', kind: 'Video', name: 'No Signal', line: 'Four foxes, one car and no phone signal: the music video.', cta: 'Watch' },
  { path: 'sizing-up', focus: '62%', kind: 'App', name: 'Sizing Up', line: 'What the world’s biggest things are worth, drawn to scale.', cta: 'Open' },
  { path: 'crows-deck', focus: '46%', kind: 'Game', name: 'The Crow’s Deck', line: 'A memory game against a crow who cheats at cards.', cta: 'Play' },
  { path: 'teeth-and-neon', focus: '46%', kind: 'Music', name: 'Teeth & Neon', line: 'Ten pop songs by a band of four foxes.', cta: 'Listen' },
  { path: 'fox-brawl', focus: '76%', kind: 'Game', name: 'Fox Brawl', line: 'Knock everyone off the island before they do it to you.', cta: 'Play' },
  { path: 'yieldseeker-video', focus: '66%', kind: 'Video', name: 'YieldSeeker: put an agent on it', line: 'AI agents that look after your money while you sleep.', cta: 'Watch' },
  { path: 'overlap', focus: '67%', kind: 'App', name: 'Overlap', line: 'Find a meeting time that’s kind to every city.', cta: 'Open' },
];
export const HIGHLIGHTS: Highlight[] = highlights.map(({ path, picture = path, ...rest }) => ({ ...rest, image: `highlights/${picture}.jpg`, url: `${import.meta.env.BASE_URL}experiments/${path}/` }));

/** Games with more to them than a few minutes, of any kind */
export const CORE_GAMES = [
  { slug: 'tailwind', name: 'Tailwind', outcome: 'Platform game', description: 'Seven worlds and 56 levels. Run, jump and glide on a fox’s tail to win back the stolen winds.' },
  { slug: 'foxglove', name: 'Foxglove', tag: 'Under construction', outcome: 'Adventure, demo to play', description: 'A sunny valley, a thieving Crow King and a fox whose tail picks up whatever he dips it in.' },
  { slug: 'the-borrowed-crown', name: 'Fox Fables: The Borrowed Crown', tag: 'Under construction', outcome: 'Role-playing, demo to play', description: 'Two childhood friends, a travelling theatre and an old crown that should have stayed lost.' },
  { slug: 'fox-brawl', name: 'Fox Brawl', outcome: 'Platform fighter', description: 'Five fighters from five of these experiments, and five stages that don’t keep still. For one to four, or two on one keyboard.' },
].map(card);

/** Games you can play in a few minutes */
export const CASUAL_GAMES = [
  { slug: 'the-last-lighthouse', name: 'The Last Lighthouse', outcome: 'Arcade game', description: 'You’re a fox with one lamp. Swing the light round to keep ships off the rocks, and see off the Crow King on night seven.' },
  { slug: 'crows-deck', name: 'The Crow’s Deck', outcome: 'Memory game', description: 'Remember the cards and find the pairs before your candles go out. The Crow King deals, and he cheats.' },
  { slug: 'foxtrot', name: 'Foxtrot', outcome: 'Snake game', description: 'Lead a line of lost cubs home through the snow. The longer it gets, the more it’s worth, and the more the Crow King wants it.' },
  { slug: 'one-more-orbit', name: 'One More Orbit', outcome: 'Timing game', description: 'Swing a fox’s rocket from planet to planet. Let go at the right moment, before the planet pulls you in.' },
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
  { slug: 'skyline', name: 'Skyline', outcome: 'Timing game', description: 'A fox works the crane. Tap to drop each floor, and anything hanging over the edge falls away.' },
  {
    slug: 'ping',
    name: 'Ping',
    outcome: 'Sonar survival',
    description: 'A pitch-black sea cave. You’re a fox who can only see by sonar, and something else can hear it.',
  },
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
  { slug: 'adding-up', name: 'Adding Up', outcome: 'Portfolio checker', description: 'See your stocks, crypto, cash, property and debts as one number, then replay 2008 or 2022 to see what a bad year would do.' },
  { slug: 'dividing-up', name: 'Dividing Up', outcome: 'Budget tracker', description: 'See what’s left this month, and who owes whom when you share rent, bills or dinner.' },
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

/** Things that have a website of their own, so these links leave this site */
export const EXPLORE_APPS: SecondaryProject[] = [
  {
    name: 'The Everything Timeline',
    outcome: 'History, on its own site',
    description: 'All of history on one timeline, from the Big Bang to today, and a globe that shows who ruled where in any year.',
    image: 'experiments-art/the-everything-timeline.jpg',
    url: 'https://theeverythingtimeline.com/',
  },
];
