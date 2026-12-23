# NOT ENOUGH ANIMATIONS!!

- **Creator:** mustarddd
- **Workshop:** https://bloxdhub.com/workshop/not-enough-animations-m2082
- **Uses snapshot:** 2.8k (2026-12-22)
- **Collected:** 2026-12-22

## What it does

Adds custom swim, ladder-climb, fall/landing, fast-run, walk and idle animations, plus spear-swing and consumable-use animations.

## Install and cautions

Paste `world-code.js` into World Code. It replaces `tick`, `onPlayerClick`, `onPlayerStartChargingItem`, `onPlayerFinishChargingItem`, and `onPlayerLeave`; merge these callbacks with existing world code. It scans player body-unit blocks each tick to detect water/ladder conditions, so watch performance in busy worlds. The speed values use squared velocity; movement thresholds may need tuning. `onPlayerStartChargingItem` expects a string item name.

The three VM tests cover idle animation de-duplication, eating-lock behavior, and state cleanup. They do not verify Bloxd API compatibility or in-game visuals.
