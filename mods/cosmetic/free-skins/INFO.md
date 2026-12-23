# Free.Skins!!!

- **Creator:** sir_groxYT
- **Workshop:** https://bloxdhub.com/workshop/freeskins-m8141
- **Code:** [world-code.js](world-code.js)
- **Collected:** 2026-12-22
- **Version shown:** 1.0.0
- **Permission:** No reuse permission statement found in the published code; ask the creator before republishing.

## What it does

Creates a following mesh that mirrors a player's appearance and adds a per-player `Customize` → `Skin` dropdown with twelve presets. The `skin <preset>` command also applies a preset.

## Installation and cautions

Paste the complete file into a World's World Code. This code defines `onPlayerJoin`, `onPlayerLeave`, `onPlayerBoughtShopItem`, and `playerCommand`; combining it with other mods that define these callbacks requires manually merging handlers. Players already online when the code is loaded will not have their mesh/shop initialized until they rejoin.

The source hides the player's normal avatar with `canSee: false`. Mesh creation, attachment, texture updates, and cleanup depend on Bloxd APIs and have not been integration-tested in this repository. The command parser does not validate missing arguments before passing them to the preset lookup. A VM smoke test verifies the join-and-apply flow and all nine appearance layers, but this is not a live Bloxd test.
