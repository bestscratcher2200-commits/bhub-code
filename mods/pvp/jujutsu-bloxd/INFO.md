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

The original was collected from 24 externally hosted chunks and assembled here. During assembly, several transcription/syntax defects were corrected (invalid `try` statements embedded in expression sequences and a malformed string expression). `world-code.js` passes Node's JavaScript syntax parser. This only verifies syntax; Bloxd API compatibility and in-game behavior have **not** been tested. The source is heavily minified, so auditing and future maintenance are difficult.

## Risks / limitations

- Several abilities modify blocks, including temporary destruction/restoration. Test world protection and restoration behavior carefully.
- The script uses many player, mob, sound, particle, UI, and world APIs; an API mismatch can cause runtime errors.
- It wraps and replaces a large number of global callbacks. Combining it with other mods may silently break or be broken by callback ordering.
- No independent security or gameplay balance audit has been completed.
