# Arthur Fox — Consulting Landing Page

Personal consulting landing page for Arthur Fox (Software Development Consulting & Internal AI Transformation).

- **Live URL (GitHub Pages):** https://afox.im/
- **Full Implementation Blueprint:** see [`PLAN.md`](./PLAN.md)

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Experiments

`/experiments/` lists side projects. Each one is its own repo under [OMA-AFOX](https://github.com/OMA-AFOX) and is served from `/experiments/<slug>/`.
They have no websites of their own: deploying this site copies in the `main` branch of each. So after changing an experiment, deploy this site to put it live.

**The foxes you play as are all male, in every one of Arthur's games: he, him, his.** That includes the foxes in Tailwind, Foxglove, The Borrowed Crown and Fox Brawl. The exception is Juno, the singer from Teeth & Neon, who is female. Arthur asked for this on 25 December 2026, after the wrong word kept turning up.

To add one, follow the note at the top of `src/data/experiments.ts`.

## Deploying

```bash
npm run release   # build everything into dist/, then `npm run preview` to look at it
npm run deploy    # the same, then publish to the gh-pages branch
```

Commit and push to `main` first. `npm run dev` shows this site but not the experiments themselves.

## Saves in the core games

Every core game keeps your place the same way: by itself, as a file, and as a link. What that means, the rules, and the code to copy into a new one are in [docs/game-saves](docs/game-saves/README.md).
