# Arthur Fox — Consulting Landing Page

Personal consulting landing page for Arthur Fox (Software Development Consulting & Internal AI Transformation).

- **Live URL (GitHub Pages):** https://oma-afox.github.io/arthur-fox-consulting/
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

To add one, follow the note at the top of `src/data/experiments.ts`.

## Deploying

```bash
npm run release   # build everything into dist/, then `npm run preview` to look at it
npm run deploy    # the same, then publish to the gh-pages branch
```

Commit and push to `main` first. `npm run dev` shows this site but not the experiments themselves.
