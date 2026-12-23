# orbital strike cannon real

- **Creator:** radhakrishnanj ([@radhakrishnanj](https://bloxdhub.com/@radhakrishnanj))
- **Link:** https://bloxdhub.com/workshop/orbital-strike-cannon-real-m765
- **Date collected:** 2026-12-22
- **Version:** 21.00
- **Category:** pvp

## How to install

1. Enable mob spawning in your world options.
2. Copy the contents of `world-code.js`.
3. Open your Bloxd world settings, navigate to **World Code**, and paste the script.
4. Save and submit the World Code.

## Usage

- Shoot an **Arrow of Aura XP**: Triggers a massive circular orbital strike with falling Moonstone Explosives and delayed RPG explosion blasts in concentric rings.
- Shoot an **Arrow of Shield**: Triggers a vertical 50-block drilling TNT blast column downwards.

## Problems / Watch out for

- Blocks natural mob spawning globally for all mobs except "Draugr Zombie" via `onWorldAttemptSpawnMob`.
- Uses transparent temporary Draugr Zombie mobs attacking each other with RPG / Super RPG weapons to produce game explosions.
- Overrides `tick`, `onPlayerThrowableHitTerrain`, and `onWorldAttemptSpawnMob`.

## Permission

None found (Creator attribution note: "brainfood made this code and sub to brainfoodBF")
