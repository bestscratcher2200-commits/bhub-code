# Crystal PvP Kit

- **Creator:** friedeggies ([@friedeggies](https://bloxdhub.com/@friedeggies))
- **Link:** https://bloxdhub.com/workshop/crystal-pvp-kit-m2820
- **Date collected:** 2026-12-22
- **Version:** v67
- **Category:** pvp

## How to install

1. Copy the contents of `world-code.js`.
2. Open your Bloxd world settings, navigate to **World Code**, and paste the script.
3. Save and submit the World Code.

## Usage

- **End Crystals:** Place `Magenta Portal` onto `Obsidian` or `Bedrock`. Punching/right-clicking it triggers an explosion dealing high damage (increased against airborne players) and impulse.
- **Respawn Anchors:** Place `Black Concrete` (anchor base) and insert 4 `Moonstone` charges. Once fully charged (turns into `Black Neon`), right-click or break it to explode. Crouching + right-clicking sets your respawn location at the anchor.
- **Totem of Undying:** Hold a `Gold Spade` in your hotbar (slots 0-9) to survive lethal damage with speed and regeneration effects.

## Problems / Watch out for

- Anchor explosions destroy non-blast-resistant blocks in a 3-block radius.
- Respawn points set on anchors persist in memory even if the anchor block is later destroyed.
- Overrides `onPlayerChangeBlock`, `onPlayerAttemptAltAction`, `onAttemptKillPlayer`, and `onRespawnRequest`.

## Permission

None found (Creator attribution in code: `// sub to @butfriedeggies`)
