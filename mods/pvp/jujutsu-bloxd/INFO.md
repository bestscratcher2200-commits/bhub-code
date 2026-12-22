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

This is a **World Code** script, not an ordinary code-block snippet. Before installing, replace the `WORLD_ADMINS` names at the top with the trusted account names for your own world; the defaults are the original creators, not your server moderators. Back up the world first, then paste the complete contents of `world-code.js` into the world's World Code editor. It is a large script (about 254 KB formatted), so verify the editor accepts it. `world-code.compact.js` is a whitespace-minified install copy (about 150 KB) for editors with tighter limits; it contains the same corrections and passes startup/metadata smoke checks. Regenerate it from this directory with `npx terser@5.44.1 world-code.js --output world-code.compact.js`; do not hand-edit the compact copy. Test in a disposable world before using it on a live/public world. It defines many event callbacks and wraps prior callbacks; compatibility with other World Code mods is not guaranteed.

## Collection and validation notes

The original was collected from 24 externally hosted chunks and assembled here. Assembly defects were corrected: invalid `try` statements embedded in expression sequences and a malformed string expression.

Static review found and fixed three gameplay issues:

- Identifier collisions broke both the scheduled-callback queue and placed-mesh cleanup: one name was used for a queue and its drain function, and another was used for both a mesh list and its cleanup function. These now use distinct queue/list state and functions. Scheduled callbacks also fail independently and are logged rather than aborting the queue.
- Trying to consume a Sukuna finger at the configured cap removed the item despite rejecting the effect. The cap check now retains the item, and failed inventory removal no longer grants progression effects.
- If a four-piece cursed-armor grant fails partway through, the grant now rolls back the earlier pieces to avoid free partial sets.

The source has been formatted for navigation. The compact copy was checked to have the same JavaScript AST as the formatted source. The files pass Node syntax validation and the readable source passes selected ESLint static checks (undefined names, unreachable code, duplicate object keys, and constant binary expressions).

Mock-world VM smoke tests (`node --test mods/pvp/jujutsu-bloxd/smoke.test.js`) cover script startup, callback installation/chaining, due-tick scheduling, isolation of thrown scheduled tasks, configuration coherence for all techniques/moves/curses, no-target calls through every dispatcher, right-click move energy/cooldown flow and low-energy rejection, domain activation on mocked flat terrain and terrain rejection, `/jjk` dispatch, rejection of unauthorised admin/summon commands, technique selection, successful/failed Sukuna finger consumption, and rollback/success of cursed-armor purchases. The API proxy is deliberately incomplete: these tests do not verify Bloxd API compatibility or in-game behavior.

The maintainer has confirmed the mod works in a live Bloxd world. The smoke tests remain mock-world tests and do not independently verify API compatibility or live behavior. Its original heavily shortened/obfuscated identifiers still make auditing and future maintenance difficult.

## Risks / limitations

- Enables `canAttack` for players on script startup and join. This may override the world's intended PvP configuration and is not visibly restored when the mod is removed.
- Several abilities modify blocks, including temporary destruction/restoration. The restoration queue is in memory; a world reload or script reset before the timer fires may leave destroyed blocks unrestored. Test on a backup and verify restoration behavior carefully.
- The per-tick systems scan players, mobs, domains, and timed effects and can emit many particles; performance under a busy world has not been benchmarked.
- The script uses many player, mob, sound, particle, UI, and world APIs; an API mismatch can cause runtime errors.
- It wraps and replaces a large number of global callbacks. Combining it with other mods may silently break or be broken by callback ordering.
- No independent security or gameplay balance audit has been completed.
