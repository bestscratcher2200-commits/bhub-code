# Effortless Building mod remake

- **Creator:** mustarddd
- **Workshop:** https://bloxdhub.com/workshop/effortless-building-mod-remake-m1968
- **Collected:** 2026-12-22
- **Use snapshot:** 727 uses (2026-12-22 listing snapshot)
- **Attribution:** Preserve the creator and Workshop URL when reusing.

## What it does

Creative-mode cuboid building and clearing tool: select two corners with a held block or the custom Destroy stick, then queue block placements/removals. It caps each selection at 4,000 blocks and processes at most 50 queued blocks per tick.

## Install and cautions

Paste `world-code.js` into World Code. It replaces `tick`, `onPlayerChat`, `onPlayerAttemptAltAction`, `onPlayerClick`, and `onPlayerLeave`; merge callbacks with existing handlers. Only start the tool for players whose creative access is trusted. The size cap bounds each operation, but there is no per-region claim/ownership check, and `_EBQ` is a shared global queue. Review before combining with other world-code mods.

The VM smoke test checks the creative-mode gate, selection size cap, and queue drain behavior. This is mock coverage, not an in-game compatibility claim.
