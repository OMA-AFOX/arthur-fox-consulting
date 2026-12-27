# How every core game keeps your place

**Arthur wants this in all the core games** (asked for on 27 December 2026, after liking how Tailwind does it): Tailwind, Foxglove, Fox Fables: The Borrowed Crown, Fox Brawl, and any core game made after them.

## What a player gets

1. The game **saves by itself** in the browser. If the browser won't keep anything (a private window), it says so.
2. A **Your save** panel, easy to find from the title or the menu, with a line saying what's in the save.
3. **Save to a file** and **Open a save file.** On a phone, saving opens the share sheet.
4. **Copy a save link.** The whole save is inside the link, after `#save=`, so nothing is sent to a server. Opening it in any browser carries on from there.
5. **Nothing is ever lost by accident.** Opening a save or starting again mustn't destroy the game somebody had. There are two ways to do that:
   - **Add the two together** when everything in a save can be added without cheating (levels finished, best times). Tailwind and Fox Brawl.
   - **Replace it, and put the old one to one side** when a save has things to spend or a story that's moved on. The panel then has a button to swap back. Foxglove and Fox Fables.

## Rules for whoever changes a game

- **If a game starts keeping something new, check it survives a trip through a file and a link.** A save is cleaned by `tidy()` when it's opened, and anything `tidy()` doesn't know about is dropped. Each game has a test that sends a full save both ways. Add the new thing to that test.
- **Old saves, files and links must always open.** Fill in what's missing. Don't rename what's kept without reading the old name too.
- **Never trust what's in a save.** Anybody can edit a file. `tidy()` checks numbers, and lets through only names the game knows.
- **Each game's saves carry its own name,** so one game never opens another's. A demo and its full game are kept apart as well.

## Where it is

| Game | Files | Two saves are |
| --- | --- | --- |
| Tailwind | `save.js`, the first one, with its own short links | added together |
| Foxglove | `sim/save.js`, `test/save.test.mjs` | swapped |
| Fox Fables | `engine/keeping.js`, `engine/saves.js`, `engine/saves.test.mjs` | swapped |
| Fox Brawl | `keeping.js`, `saves.js`, `saves.test.mjs` | added together |

## Putting it in a new game

Copy [`keeping.js`](keeping.js) from this folder. It does the browser, the file, the link and the swapping, and it doesn't need changing. Then write a small file beside it with the game's name, where it's kept, and `tidy()`. Fox Brawl's `saves.js` is the shortest one to copy. Tailwind and Foxglove came first and have their own versions, which work the same way for the player.

`keeping.js` here is the master copy. If you fix something in it, change it here and in every game that has it.
