# Scoreboard and visit counts

A small Cloudflare Worker with a database. It keeps the games' high scores and counts visits to afox.im without cookies.

- `client.js`: the Scores button. Publishing the site copies it into every game that has a `scores.js`. Copy it to the game's own repo too when it changes.
- `src/checker.js`: does the replaying, in a Durable Object because those may think for longer on the free plan.
- `src/index.js`: the server. `src/replay.js` plays each run again to work out the score, so a page can't make one up.
- `src/rules/`: copies of the games' rules. If a game's rules change, update the copy and `src/replay.js`, and record a new run in `test/runs/`.
- `src/stats.js`: the private numbers page at `/stats`. Its password can only be chosen from the one-time setup link, `/stats?setup=<SETUP secret>`.
- Tailwind has a board for each of its 56 levels, another for each level on hard (ending in `-hard`, and checked by the hard rules), and one for each world that adds up its eight normal times. Its scores are times, so the lowest wins.
- `npm test` checks recorded runs, broken runs and cheating.

It runs at https://afox-scores.afox-im.workers.dev on Cloudflare's free plan. Pushing here does not publish it: run `npm run deploy` signed in to that Cloudflare account, or upload it through the Cloudflare API. Its address goes in `src/data/scores.ts`. If that is empty, the button and the counting are off.

Forgotten the stats password? Delete the `password` row from the `settings` table in the Cloudflare dashboard (D1, `afox-scores`), set a new `SETUP` secret on the Worker, and open `/stats?setup=` followed by that secret.
