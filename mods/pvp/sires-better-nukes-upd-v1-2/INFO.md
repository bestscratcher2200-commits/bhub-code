# Sire's better nukes [UPD V1.2]

- **Creator:** Sire_XD ([@Sire_XD](https://bloxdhub.com/@Sire_XD))
- **Link:** https://bloxdhub.com/workshop/sires-better-nukesupd-v12-m2704
- **Date collected:** 2026-12-22
- **Version:** 1.2 (Workshop v1.1)
- **Category:** pvp

## How to install

1. Copy the contents of `world-code.js`.
2. Open your Bloxd world settings, navigate to **World Code**, and paste the script.
3. Save and submit the World Code.

## Usage

On joining, players receive Nuclear Devices (`Timed Spike Bomb Block`) and various core paintballs:
- **Yellow Paintball (Uranium Core):** Mini Nuke (radius 25)
- **Lime Paintball (Plutonium Core):** Atomic Bomb (radius 40)
- **Cyan Paintball (Hydrogen Core):** Hydrogen Bomb (radius 85)
- **Black Paintball (Radiation Core):** Radiation Bomb (radius 50, withers vegetation and soil)
- **Red Paintball (Meteorite Core):** Meteorite Bomb (radius 50, descends from sky, generates lava/magma crater)
- **Purple Paintball (Black Hole Core):** Black Hole Singularity (radius 35, rises into air, pulls in players and floating terrain blocks)
- **Orange Paintball (Hellfire Core):** Hellfire Bomb (radius 65, large obsidian crater filled with lava)

To prime: Place a Nuclear Device block and right-click it with the desired Core Paintball.

## Problems / Watch out for

- Highly destructive terrain clearing algorithms and particle loops.
- Creates persistent radiation fallout and contamination zones lasting several minutes.
- Uses lobby DB key `nukeVoidArchive` and creates chests for archive logs.
- Overrides `onPlayerJoin`, `onPlayerAttemptAltAction`, and `tick`.

## Permission

None found (Creator attribution in description: "the credit for original code goes to gene")
