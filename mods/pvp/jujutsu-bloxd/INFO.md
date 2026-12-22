# Jujutsu Bloxd

- **Creator:** Lokopoko / DraugrStudios
- **Category:** PvP / minigame RPG
- **Source:** [Bloxdhub workshop page](https://bloxdhub.com/workshop/jujutsu-bloxd-m6226); the full source was published in 24 parts at [JustPaste.it](https://justpaste.it/j012m).
- **Collected:** 2026-12-22
- **Version:** Not stated in the collected source.
- **Permission:** No reuse permission was found in the source; ask the creator before republishing or using it outside your own world.

## Contents

The world code implements Jujutsu Kaisen-inspired sorcerer techniques, domains and clashes, cursed spirits and shikigami, progression, Sukuna's fingers, an armory, and player guidance/tutorial features.

## Installation

This is a **World Code** script, not an ordinary code-block snippet. Back up the world first, then paste the complete contents of `world-code.js` into the world's World Code editor. Test in a disposable world before using it on a live/public world. It defines many event callbacks and wraps prior callbacks; compatibility with other World Code mods is not guaranteed.

## Collection and validation notes

The original was collected from 24 externally hosted chunks and assembled here. Assembly defects were corrected (invalid `try` statements embedded in expression sequences and a malformed string expression). Static review found and fixed a scheduler name collision that made queued callbacks unusable; scheduled callbacks now fail independently and are logged rather than aborting the queue. It also found that trying to consume a Sukuna finger at the configured cap removed the item despite rejecting the effect; the cap check now retains the item. Failed inventory removal now also prevents granting the finger's progression effects. The source has been formatted for navigation. It passes Node syntax validation and selected ESLint static checks (undefined names, unreachable code, duplicate object keys, and constant binary expressions). Mock-world VM smoke tests (`node --test mods/pvp/jujutsu-bloxd/smoke.test.js`) also cover script startup, callback installation/chaining, due-tick scheduling, isolation of thrown scheduled tasks, `/jjk` dispatch, rejection of an unauthorised summon command, and successful/failed Sukuna finger consumption paths. Its API proxy is deliberately incomplete: this does not verify Bloxd API compatibility or in-game behavior, which have **not** been tested. The original's heavily shortened/obfuscated identifiers still make auditing and future maintenance difficult.

## Risks / limitations

- Enables `canAttack` for players on script startup and join. This may override the world's intended PvP configuration and is not visibly restored when the mod is removed.
- Several abilities modify blocks, including temporary destruction/restoration. Test world protection and restoration behavior carefully.
- The script uses many player, mob, sound, particle, UI, and world APIs; an API mismatch can cause runtime errors.
- It wraps and replaces a large number of global callbacks. Combining it with other mods may silently break or be broken by callback ordering.
- No independent security or gameplay balance audit has been completed.
