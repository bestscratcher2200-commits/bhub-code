# ULTIMATE Mace Mod

- **Creator:** lincolnearley ([@lincolnearley](https://bloxdhub.com/@lincolnearley))
- **Link:** https://bloxdhub.com/workshop/ultimate-mace-mod-m1999
- **Date collected:** 2026-12-22
- **Version:** 1.21
- **Category:** pvp

## How to install

1. Copy the contents of `world-code.js`.
2. Open your Bloxd world settings, navigate to **World Code**, and paste the script.
3. Save and submit the World Code.

## Usage

Recreates Minecraft 1.21 smash attack mace combat mechanics with bounce mechanics and AOE ground shockwaves.
- **Crafting Recipes (Workbench):**
  - Material Block + Moonstone Explosive + Fat Brown Mushroom + Knight Heart = Tiered Mace (Wood, Stone, Iron, Gold, Diamond, Moonstone).
- **Smash Attack:** Jump or fall from a height (> 1.5 blocks) and hit an enemy while falling. Deals damage scaled by fall distance and tier cap, bounces you back up into the air, grants brief immunity to fall damage, and launches nearby enemies with an expanding particle shockwave.

## Problems / Watch out for

- Sets temporary player invincibility (`maceActiveHits`) on successful hits.
- Overrides `tick`, `onPlayerJoin`, `onPlayerLeave`, `onPlayerDamagingMob`, and `onPlayerDamagingOtherPlayer`.

## Permission

None found
