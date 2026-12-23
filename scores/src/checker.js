import { BadRun, replay } from './replay.js';
/** Plays runs again. It stores nothing. */
export class Checker {
  async fetch(req) { const [game, seed, moves] = await req.json(); try { return new Response(String(replay(game, seed, moves))); } catch (e) { return new Response('', { status: e instanceof BadRun ? 422 : 500 }); } }
}
