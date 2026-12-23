# Realistic Tree Physics! V2

- **Creator:** FyreGoose ([@FyreGoose](https://bloxdhub.com/@FyreGoose))
- **Link:** https://bloxdhub.com/workshop/realistic-tree-physics-v2-m6797
- **Date collected:** 2026-12-22
- **Version:** 1.0.0
- **Category:** survival

## How to install

1. Copy the contents of `world-code.js`.
2. Open your Bloxd world settings, navigate to **World Code**, and paste the script.
3. Save and submit the World Code.

## Usage

Break the bottom log of any naturally grounded tree. The connected logs and leaves will convert into animated mesh entities, tip and fall over in a random direction with realistic gravity and dust particles, deal damage to players caught under it, settle on the ground, and drop their corresponding items.

## Problems / Watch out for

- Paste this script *after* other mods that define `tick` or `onPlayerChangeBlock` to ensure chained callback wrapping works properly.
- Falling trees deal 40 damage (`LUMBER_DAMAGE`) to any player they hit.
- Uses mesh entities, subject to the in-game mesh limit (configured to a maximum of 105 meshes per tree and up to 10 trees at once).

## Permission

"If you use or redistribute this code, please give credit to Fyregoose as the original creator."
