# Durability code with mending

- **Creator:** EliteEstarProYT ([@EliteEstarProYT](https://bloxdhub.com/@EliteEstarProYT))
- **Link:** https://bloxdhub.com/workshop/durability-code-with-mending-m6398
- **Date collected:** 2026-12-22
- **Version:** 1.0.0
- **Category:** survival

## How to install

1. Copy the contents of `world-code.js` (or use the corrected version in `fixed/world-code.js`).
2. Open your Bloxd world settings, navigate to **World Code**, and paste the script.
3. Save and submit the World Code.

## Usage

Adds durability counters and custom durability bars to weapons, tools, armor, and hang gliders.
- Breaking blocks or damaging mobs/players reduces tool/armor durability.
- Gliding reduces glider durability over time while airborne.
- Gaining aura/XP automatically mends damaged equipped armor or hotbar items.

## Problems / Watch out for

- **Pickaxe Durability Bug in original:** The original creator placed `"Moonstone"` before `"Gold"` in `ITEM_DATA.Pickaxe.materials`, giving Moonstone Pickaxes 32 durability and Gold Pickaxes 1561. Use `fixed/world-code.js` for the corrected version.
- Overrides `tick`, `onPlayerJoin`, `onPlayerLeave`, `onPlayerDamagingOtherPlayer`, `onPlayerDamagingMob`, `onMobDamagingPlayer`, and `onPlayerChangeBlock`.

## Permission

None found
