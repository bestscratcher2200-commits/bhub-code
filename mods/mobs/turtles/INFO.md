# Turtles!

- **Creator:** RedTurtle ([@RedTurtle](https://bloxdhub.com/@RedTurtle))
- **Link:** https://bloxdhub.com/workshop/turtles-m5819
- **Date collected:** 2026-12-22
- **Version:** 1.0.0
- **Category:** mobs

## How to install

1. Copy the contents of `world-code.js`.
2. Open your Bloxd world settings, navigate to **World Code**, and paste the script.
3. Save and submit the World Code.

## Usage

- **Spawning:** Wild turtles naturally spawn near water bodies around players. Chat commands `!turtle` and `!auturtle` manually spawn standard or rare autumn variant turtles.
- **Taming:** Hold `Grass` and right-click a wild turtle. Taming gives you a Mob Catcher.
- **Mob Catcher & Placement:** Right-click your tamed turtle with a Mob Catcher to pick it up into a `Pet Turtle` spawn item. Left-click to place it back down.
- **Riding:** Right-click with a `Saddle` (Pine Slab) to saddle the turtle, then right-click to mount and steer. Turtles can walk on land and swim on water surfaces.
- **Persistence:** Pet data (position, health, saddle state, variant) automatically saves to player database values on leave and loads on join.

## Problems / Watch out for

- Multi-part mesh entity mob with 9 constituent mesh blocks per turtle plus saddles.
- Overrides `onPlayerClick`, `onPlayerAttemptAltAction`, `onPlayerAltAction`, `tick`, `onPlayerLeave`, `onPlayerJoin`, `onPlayerChat`, and `doPeriodicSave`.

## Permission

None found
