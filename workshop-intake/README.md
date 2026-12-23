# Workshop code intake

Code captured/transcribed from Workshop `/code` pages for one-by-one static review. These are source intake records, not automatically accepted into the curated `mods/` tree. Preserve creator attribution and source URL; the user directs treating uploads as free use for this project. Some files are normalized transcriptions rather than byte-for-byte downloads; `More structures` was inspected but its tool output was truncated, so it is not counted as a complete saved source.

## Intake/review queue log

| Item | Uses snapshot | Source captured | Decision | Static findings |
|---|---:|---|---|---|
| [Totem of Undyng in Bloxd!!](https://bloxdhub.com/workshop/totem-of-undyng-in-bloxd-m164) · BloxdRickYT | 1.5k | complete | Hold for API/test review | Useful survival mechanic; writes undeclared global `slot`; damage callback does not cancel incoming damage; callback name and timing need validation. |
| [Mace](https://bloxdhub.com/workshop/mace-m101) · friedeggies | 1.5k | complete | Reject | Adds fixed 20 damage whenever vertical position has a fractional component >0.1 (not necessarily a fall/slam); resets velocity to 20 and emits 100 particles per hit. Unbalanced and easy to trigger. |
| [ORBITAL-STRIKE CANNON!!!](https://bloxdhub.com/workshop/orbital-strike-cannon-m464) · Lsagon | 988 | complete | Reject | Clears a radius-4 sphere of world blocks, deals -500 health, emits 400 particles; no permission/bounds guard. Severe grief and performance risk. |
| [Shield! (debug mode)](https://bloxdhub.com/workshop/shield-debug-mode-the-original-mod-m439) · BlueNoob | 955 | complete | Reject | Tick repeatedly overwrites shield to 15 while held and emits attachments every tick; ineffective/unbounded protection design and no damage prevention. |
| [Super Pickaxe!](https://bloxdhub.com/workshop/super-pickaxe-m4502) · Shashibo | 822 | complete | Reject | Converts each block break into up to 27 block removals and item drops without region/permission checks; grief/performance risk. |
| [[UPDATED] Durability Mod](https://bloxdhub.com/workshop/updated-durability-mod-m1890) · lincolnearley | 830 | complete | Promising; tests pending | Broad durability system with durability metadata, break removal and glider wear. Static parse succeeds; callbacks assume string item names/`i.includes`, and tick cadence hard-codes 50 ms. Validate API/event behavior before promotion. |
| [YT rank + Super Rank](https://bloxdhub.com/workshop/yt-rank-super-rank-m134) · deleted_3526 | 963 | complete | Keep as small template; review pending | Custom chat prefix for one hard-coded player name; writes undeclared global `playerName`; limited scope and easy to adapt, but not a general rank system. |
| [Guard NPC](https://bloxdhub.com/workshop/guard-npc-m1042) · sansyoshi | 818 | complete | Reject | Hard-coded 55 damage, hostility/chase radius 64 and `onDeathAura` 405; dangerous combat tuning and possible area damage. |
| [Custom Skin Bundle!](https://bloxdhub.com/workshop/custom-skin-bundle-m516) · GreatJake | 783 | complete | Hold for API validation | Six direct head-skin calls (page says five included code blocks); safe cosmetic purpose, but `Zombie`/`Wizard` capitalization and the page's `myId` setup need verification. |
| [Effortless Building mod remake](https://bloxdhub.com/workshop/effortless-building-mod-remake-m1968) · mustarddd | 727 | complete | Accepted after VM tests | Creative-mode gate, 4,000-block volume cap and 50 edits/tick make the bulk tool bounded. Shared global queue and no world-region allowlist noted; see curated `mods/` copy and tests. |
| [Long Range Teleporter](https://bloxdhub.com/workshop/long-range-teleporter-m31) · Crownix | 3.9k | complete | Reject | On join, writes the teleporter item directly into inventory slot 0 whenever the item is absent; can overwrite an unrelated item. No cooldown; repeated 600-block scans on click. |
| [NOT ENOUGH ANIMATIONS!!](https://bloxdhub.com/workshop/not-enough-animations-m2082) · mustarddd | 2.8k | complete | Accepted after VM tests | Useful set of movement/combat/eating animations. Three mock tests pass; per-tick body-block scans and live API/visual behavior still need observation. See curated `mods/` copy. |
| [Planes Mod](https://bloxdhub.com/workshop/planes-mod-m1001) · Lokopoko | 692 (2026-12-23) | complete | Reject | No assignment path ever changes `activePlane` from null in the fetched code; yet it contains an unlimited-use Nuke (80-block radius), 200 impulse and fall damage disabled. Description/comments indicate missing setup code blocks; do not use standalone. |
| [ULTIMATE Mace Mod](https://bloxdhub.com/workshop/ultimate-mace-mod-m1999) · lincolnearley | 870 (2026-12-23) | complete | Hold for balance/API tests | Tiered fall damage and shockwave idea is useful, but maximum 500 damage and six-tick invincibility are high-impact; comments report wind-burst failures. |

## Captured source files

- `totem-of-undyng-m164/world-code.js`
- `mace-m101/world-code.js`
- `orbital-strike-cannon-m464/world-code.js`
- `shield-debug-mode-m439/world-code.js`
- `super-pickaxe-m4502/world-code.js`
- `updated-durability-mod-m1890/world-code.js`
- `yt-rank-super-rank-m134/world-code.js`
- `guard-npc-m1042/world-code.js`
- `custom-skin-bundle-m516/world-code.js`
- `effortless-building-mod-remake-m1968/world-code.js`
- `long-range-teleporter-m31/world-code.js`
- `not-enough-animations-m2082/world-code.js`
- `planes-mod-m1001/world-code.js`
- `ultimate-mace-mod-m1999/world-code.js`

## Reviewed but not counted as source-file intake

- [Wither](https://bloxdhub.com/workshop/m3282) · Planterus · 653 uses (2026-12-23): full four-chunk source inspected but not copied. Any player can summon by building the trigger; it performs frequent AI/mesh updates, attacks with RPG/launcher projectiles, and guarantees large drops plus 25,000 aura. Public comments report the alternate variants fail. Rejected for unbounded summon/reward/performance/API risk.
- [Durability SMP code Guide!!!](https://bloxdhub.com/workshop/durability-smp-code-guide-m2582) · ItzBiury · 780 uses (2026-12-23): complete two-chunk source inspected but not copied. Bundles durability, totem and hidden chest persistence; callback parameter assumptions, direct attribute dereferences, and shared storage at y=-9999 need isolation. A user comment reports the durability HUD fails with spectral armor. Hold for targeted tests.

Count only complete saved source files as intake. Listing records, fetched page fragments, and incomplete multi-part sources do not count.
