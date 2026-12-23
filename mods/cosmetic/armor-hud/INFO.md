# Armor HUD

- **Creator:** Pillagerplayz ([@Pillagerplayz](https://bloxdhub.com/@Pillagerplayz))
- **Link:** https://bloxdhub.com/workshop/armor-hud-m542
- **Date collected:** 2026-12-22
- **Version:** 1.0
- **Category:** cosmetic

## How to install

1. Copy the contents of `world-code.js`.
2. Open your Bloxd world settings, navigate to **World Code**, and paste the script.
3. Save and submit the World Code.

## Usage

Displays your equipped armor pieces (helmet, chestplate, gauntlets, leggings, boots) and held sword as status effect icons on the bottom-left of the player HUD.

## Problems / Watch out for

- The sword icon relies on `onInventoryUpdated`, which might not trigger if only the active hotbar selection index changes without an inventory modification.
- Overrides `onInventoryUpdated`, `onPlayerJoin`, and `onRespawnRequest`.

## Permission

None found
