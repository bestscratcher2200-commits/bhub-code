# Long Range Teleporter

- **Creator:** Crownix ([@Crownix](https://bloxdhub.com/@Crownix))
- **Link:** https://bloxdhub.com/workshop/long-range-teleporter-m31
- **Date collected:** 2026-12-22
- **Version:** 1.0
- **Category:** survival

## How to install

1. Copy the contents of `world-code.js`.
2. Open your Bloxd world settings, navigate to **World Code**, and paste the script.
3. Save and submit the World Code.

## Usage

Gives players an Aura XP Fragment named "Long Range Teleporter" on join. Clicking while holding the item casts a raycast along player facing direction up to 480 blocks, searches for a 2-block-high safe landing area, and teleports the player there.

## Problems / Watch out for

- The item description says 600 blocks, but `maxSteps` is capped at `Math.min(600 / 2.0, 240) = 240` steps, meaning 480 blocks maximum range.
- Has a step size of 2.0 blocks, which can skip past single-block-thin walls.
- Given to every joining player without cost or cooldown.
- Overrides `onPlayerJoin` and `onPlayerClick`.

## Permission

None found
