# Item Frames [UPD]

- **Creator:** zachy ([@zachy](https://bloxdhub.com/@zachy))
- **Link:** https://bloxdhub.com/workshop/item-frames-upd-m7640
- **Date collected:** 2026-12-22
- **Version:** 1.1.0 (Workshop v1.0.0)
- **Category:** building

## How to install

1. Copy the contents of `world-code.js`.
2. Open your Bloxd world settings, navigate to **World Code**, and paste the script.
3. Save and submit the World Code.

## Usage

- **Crafting:**
  - Item Frame: 4 Sticks + 1 Leather
  - Thick Item Frame: 6 Sticks + 1 Leather
- **Placing:** Right-click a block surface with the Item Frame tool to place.
- **Displaying Items:** Click the frame with an item in hand to display it. Click again with empty hands to retrieve it.
- **Rotating:** Shift-click (crouch + click) to rotate the displayed item 45 degrees.
- **Commands:** Creative players can use `/frame <amount> [thick]` (1 to 999).

## Problems / Watch out for

- Minified code, making manual edits difficult.
- Takes over two internal paintball items (`Brown Quick Paintball Explosive Item` and `Brown Seeking Paintball Explosive Item`).
- Intercepts many events (`onPlayerJoin`, `tick`, `onPlayerClick`, `onPlayerAttemptAltAction`, `onPlayerAttemptChangeBlock`, `onWorldChangeBlock`, `onPlayerChangeBlock`, `playerCommand`, `doPeriodicSave`).
- Unloaded chunk reloads can cause frames to await chunk loading before mesh spawning.

## Permission

None found
