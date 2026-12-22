import type { SecondaryProject } from './content';

/**
 * The experiments page. These are all placeholders.
 * To add a real one: put a 3:2 picture in public/experiments-art/, then edit an entry here.
 * `outcome` is the small blue label. `url` is optional and makes the card a link.
 * Once none are placeholders, set HAS_PLACEHOLDERS to false and remove the
 * "noindex" line in experiments/index.html.
 */
export const HAS_PLACEHOLDERS = true;

export type Experiment = Omit<SecondaryProject, 'category'>;

const KINDS = ['AI tool', 'Small game', 'Data toy', 'Automation', 'Generative art', 'Map', 'Browser extension', 'Sound'];

export const EXPERIMENTS: Experiment[] = KINDS.map((kind, i) => ({
  name: `Experiment 0${i + 1}`,
  description: 'One line on what it is and why I made it.',
  outcome: kind,
  image: `experiments-art/0${i + 1}.svg`,
}));
