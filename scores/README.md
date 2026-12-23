# Scoreboard and visit counts

A small Cloudflare Worker with a database. It keeps the games' high scores and counts visits to afox.im without cookies.

- `client.js`: the Scores button. Publishing the site copies it into every game that has a `scores.js`. Copy it to the game's own repo too when it changes.
- `src/index.js`: the server. `src/replay.js` plays each run again to work out the score, so a page can't make one up.
- `src/rules/`: copies of the games' rules. If a game's rules change, update the copy and `src/replay.js`, and record a new run in `test/runs/`.
- `src/stats.js`: the private numbers page at `/stats`. The first person to open it chooses the password.
- `npm test` checks recorded runs, broken runs and cheating.

Cloudflare publishes it whenever this repo's `main` changes. Its address goes in `src/data/scores.ts`. If that is empty, the button and the counting are off.

Forgotten the stats password? Delete the `password` row from the `settings` table in the Cloudflare dashboard (D1, `afox-scores`), then open `/stats` and choose a new one.
