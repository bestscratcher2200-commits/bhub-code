# Hunger System

- **Creator:** GreatJake
- **Workshop:** https://bloxdhub.com/workshop/working-hunger-system-m611
- **Collected:** 2026-12-22
- **Permission:** Source credits Great Jake; no explicit reuse license found. Preserve attribution and ask before republishing.

## What it does

Adds a 100-point hunger bar. Hunger decays over time and slightly on jumps; a list of foods restores hunger on alt-action. At four hunger or less, it applies Slowness and Poisoned.

## Installation and cautions

Paste `world-code.js` into World Code. It replaces `tick`, `onPlayerJoin`, `onPlayerLeave`, `onPlayerJump`, and `onPlayerAttemptAltAction`; merge these callbacks with existing handlers rather than pasting blindly. Hunger state is in memory and resets on join/reload. It does not initialize already-online players until they rejoin. The starvation branch removes Slowness and Poisoned when recovering, which can interfere with effects from other mods. A mock VM test covers food consumption and decay; live behavior/API compatibility was not tested here.
