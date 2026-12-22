# Ore Alert (Staff Only)

- **Creator:** FraseTheDoctor
- **Workshop:** https://bloxdhub.com/workshop/ore-alert-staff-only-m8140
- **Code:** [world-code.js](world-code.js)
- **Collected:** 2026-12-22
- **Version shown:** Not stated
- **Permission:** No reuse permission statement found in the published code; ask the creator before republishing.

## What it does

When a player breaks one of eight configured ore blocks, sends the player name, ore, and block coordinates to online players whose entity names match the `STAFF` array.

## Installation and cautions

Paste the complete file into a World's World Code, then replace the default `STAFF = ["S"]` with the exact staff names. The code assigns `onPlayerChangeBlock`, so it replaces any earlier handler unless you merge them. It only observes block changes; it does not detect x-ray or prove cheating. Staff matching is name-based and case-sensitive, so a renamed player must be updated in the list. VM smoke tests verify staff-only delivery and no notification for non-ore blocks; they do not replace a live Bloxd test.
