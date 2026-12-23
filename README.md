# Bloxdhub Code Collection

A curated collection and analysis of verified mods, scripts, and code snippets from the [Bloxdhub Workshop](https://bloxdhub.com/workshop?type=mods).

## Structure

```
README.md                  what this is, plus a table of every mod: name, creator, category, verdict, link
REVIEWS.md                 the detailed reviews and notes for analyzed mods
WORKSHOP-INVENTORY.csv     full metadata ledger and phase-2 review status
workshop-intake/untested-codes/<item-id>/  verbatim raw code dumps, before analysis
mods/<category>/<mod>/
  world-code.js            the creator's World Code, unchanged (if applicable)
  code-block-1.js          each code block, unchanged (if applicable)
  INFO.md                  creator, link, date collected, version, how to install, problems, permission
  fixed/                   fixed copy and changelog (where bugs in the original were corrected)
```

### Categories

- `pvp`: Combat kits, explosive weapons, mechanics for player vs player gameplay.
- `survival`: Survival enhancements, physics, durability systems, and utility tools.
- `mobs`: Custom AI mobs, pets, animals, and entity behavior additions.
- `minigames`: Custom game modes, arenas, and interactive game systems.
- `admin`: Moderation, server management, and inspection utilities.
- `cosmetic`: Visual effects, sound/music playback, armor HUDs, and NPC skins.
- `building`: Functional furniture, display fixtures, and construction tools.
- `other`: Miscellaneous experiments and specialized scripts.

---

## Mod Catalog

| Mod Name | Creator | Category | Verdict | Link |
| --- | --- | --- | --- | --- |
| [Realistic Tree Physics! V2](mods/survival/realistic-tree-physics-v2/) | FyreGoose | `survival` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/realistic-tree-physics-v2-m6797) |
| [Item Frames [UPD]](mods/building/item-frames-upd/) | zachy | `building` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/item-frames-upd-m7640) |
| [Durability code with mending](mods/survival/durability-code-with-mending/) | EliteEstarProYT | `survival` | Worth collecting (Bugfix in `fixed/`) | [Bloxdhub](https://bloxdhub.com/workshop/durability-code-with-mending-m6398) |
| [Hunger System](mods/survival/hunger-system/) | GreatJake | `survival` | Collected; food list, decay, starvation effects; merge callbacks | [Bloxdhub](https://bloxdhub.com/workshop/working-hunger-system-m611) |
| [Crystal PvP Kit](mods/pvp/crystal-pvp-kit/) | friedeggies | `pvp` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/crystal-pvp-kit-m2820) |
| [Armor HUD](mods/cosmetic/armor-hud/) | Pillagerplayz | `cosmetic` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/armor-hud-m542) |
| [Long Range Teleporter](mods/survival/long-range-teleporter/) | Crownix | `survival` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/long-range-teleporter-m31) |
| [Turtles!](mods/mobs/turtles/) | RedTurtle | `mobs` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/turtles-m5819) |
| [Sire's better nukes [UPD V1.2]](mods/pvp/sires-better-nukes-upd-v1-2/) | Sire_XD | `pvp` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/sires-better-nukesupd-v12-m2704) |
| [Custom Music! Autumn Adventure!](mods/cosmetic/custom-music-autumn-adventure/) | RedTurtle | `cosmetic` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/custom-music-autumn-adventure-m5348) |
| [All Cosmetics and Characters](mods/cosmetic/all-cosmetics-and-characters/) | Aztec | `cosmetic` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/all-cosmetics-and-characters-m8026) |
| [orbital strike cannon real](mods/pvp/orbital-strike-cannon-real/) | radhakrishnanj | `pvp` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/orbital-strike-cannon-real-m765) |
| [Chairs!](mods/building/chairs/) | RedTurtle | `building` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/chairs-m6666) |
| [Updated Cats!](mods/mobs/updated-cats/) | RedTurtle | `mobs` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/updated-cats-m6971) |
| [ULTIMATE Mace Mod](mods/pvp/ultimate-mace-mod/) | lincolnearley | `pvp` | Worth collecting | [Bloxdhub](https://bloxdhub.com/workshop/ultimate-mace-mod-m1999) |
| [Jujutsu Bloxd](mods/pvp/jujutsu-bloxd/) | Lokopoko / DraugrStudios | `pvp` / `minigames` | In-game confirmed; 15 mock smoke tests pass | [Bloxdhub](https://bloxdhub.com/workshop/jujutsu-bloxd-m6226) |
| [Free.Skins!!!](mods/cosmetic/free-skins/) | sir_groxYT | `cosmetic` | Collected; 12 presets; merge callbacks and verify APIs | [Bloxdhub](https://bloxdhub.com/workshop/freeskins-m8141) |
| [Ore Alert (Staff Only)](mods/admin/ore-alert-staff-only/) | FraseTheDoctor | `admin` | Collected; configure staff names; not an x-ray detector | [Bloxdhub](https://bloxdhub.com/workshop/ore-alert-staff-only-m8140) |
| Free Hyper Rank | Cannoli | `cosmetic` | Skip (creator says tag is inaccurate/outdated; icon styling may be obsolete; no actual rank perks) | [Bloxdhub](https://bloxdhub.com/workshop/free-hyper-rank-check-description-for-this-codes-perks-m7484) |
| More Capes! (Updated) | _MRAYYAN__ | `cosmetic` | Skip (chat callback hijacks normal messages; rainbow sequence omits several advertised colors) | [Bloxdhub](https://bloxdhub.com/workshop/more-capes-updated-m7426) |
| Black Hole Staff | aaaaaaaaaaaaaaaa | `pvp` | Skip (extreme particle/entity force effects; performance and grief risk) | [Bloxdhub](https://bloxdhub.com/workshop/black-hole-staff-m5076) |
| BEACONS In Bloxd!!! | GreatJake | `survival` | Skip (effect removal conflicts; expensive full-base rescans) | [Bloxdhub](https://bloxdhub.com/workshop/beacons-in-bloxd-m2637) |
| The Teleportation Rod | BloxdFlame | `pvp` | Skip (unconsented player swaps; picks first nearby, not closest) | [Bloxdhub](https://bloxdhub.com/workshop/the-teleportation-rod-m2617) |
| The infinitely extending Nether | VeryNowZ | `survival` | Skip (portal duplication and slow chunk-generation risks) | [Bloxdhub](https://bloxdhub.com/workshop/the-infinitely-extending-nether-m3100) |
| Become any mob! (Fixed) | Shark | `pvp` | Skip (overwrites hotbar slots 0 and 1 on join) | [Bloxdhub](https://bloxdhub.com/workshop/become-any-mob-fixed-m507) |
| More animals (fixed) | Surly | `mobs` | Maybe (large 25-part code; custom pets can attack players; full source review pending) | [Bloxdhub](https://bloxdhub.com/workshop/more-animals-fixed-m7083) |
| ALL THE TITTLES IN BLOXD.IO (V6.00) UPDATE | TechKing531 | `cosmetic` | Skip (Broken top-level variables) | [Bloxdhub](https://bloxdhub.com/workshop/all-the-tittles-in-bloxdio-v600-update-m3562) |
| 67 mob | ilja_YT | `mobs` | Skip (Empty placeholder) | [Bloxdhub](https://bloxdhub.com/workshop/67-mob-m8027) |
| Grappling Hook | FraseTheDoctor | `survival` | Skip (Trivial velocity launch) | [Bloxdhub](https://bloxdhub.com/workshop/grappling-hook-m8142) |
| World edit Code !! | itarQ_ | `admin` / `building` | Skip (unrestricted, unbounded block-writing commands) | [Bloxdhub](https://bloxdhub.com/workshop/world-edit-code-m2602) |
| Shop code | PVP_Rowdy_yt | `other` | Skip (fragile purchase callback and payment handling) | [Bloxdhub](https://bloxdhub.com/workshop/shop-code-m1153) |
| Secret Armors! | _MRAYYAN__ | `survival` | Skip (Basic give-item script) | [Bloxdhub](https://bloxdhub.com/workshop/secret-armors-m7794) |
| NULL'S GEAR | dragonslayer_GOD | `pvp` | Skip (Trivial give-item command) | [Bloxdhub](https://bloxdhub.com/workshop/nulls-gear-m8135) |
| vampire mod | dragonslayer_GOD | `pvp` | Skip (Trivial give-item command) | [Bloxdhub](https://bloxdhub.com/workshop/vampire-mod-m8138) |
| [NOT ENOUGH ANIMATIONS!!](mods/cosmetic/not-enough-animations/) | mustarddd | `cosmetic` | Collected; 3 VM tests pass. Body-block scan/API compatibility and live visual behavior remain unverified (2.8k uses, snapshot 2026-12-22) | [Bloxdhub](https://bloxdhub.com/workshop/not-enough-animations-m2082) |
| Spear PvP Kit / Kill Leaderboard / Totem / Wind Charge | friedeggies | `pvp` | Skip (owner-only creative/code-edit privilege, explosive/delayed health manipulation, broken chat check) | [Bloxdhub](https://bloxdhub.com/workshop/spear-pvp-kitkill-leaderboardtotem-and-wind-charge-m174) |
| Mega Admin Commands | Vv_FIREKIK_vV | `admin` | Under review: hard-coded admin names and broad ban/jail/rank powers; full source audit pending | [Bloxdhub](https://bloxdhub.com/workshop/mega-admin-commands-m2703) |
| More structures — villages and nether portals | VeryNowZ | `survival` | Pending source review (1.1k uses, listing snapshot 2026-12-22) | [Bloxdhub](https://bloxdhub.com/workshop/more-structures-villages-and-nether-portals-m3115) |
| Custome Shop section | Levelbloxd_ | `admin` / `other` | Skip (clears inventory on donation; unguarded killstick, item/block grants, teleport and movement powers) | [Bloxdhub](https://bloxdhub.com/workshop/custome-shop-section-aesthetic-feature-item-donation-player--m1159) |
| Totem of Undyng in Bloxd!! | BloxdRickYT | `survival` | Pending source review (1.5k uses, listing snapshot 2026-12-22) | [Bloxdhub](https://bloxdhub.com/workshop/totem-of-undyng-in-bloxd-m164) |
| Different aura | chel_l_avatar | `cosmetic` | Deprioritized (2 uses in listing snapshot; below popularity cutoff) | [Bloxdhub](https://bloxdhub.com/workshop/different-aura-m8139) |
| Faster Moonstone Orbs | Poalcha86 | `survival` | Deprioritized (0 uses in listing snapshot; below popularity cutoff) | [Bloxdhub](https://bloxdhub.com/workshop/faster-moonstone-orbs-m8137) |
| cool sets and tools | vinzent | `pvp` | Pending source review (1.2k uses, listing snapshot 2026-12-22) | [Bloxdhub](https://bloxdhub.com/workshop/cool-sets-and-tools-m2548) |
| Super Pickaxe! | Shashibo | `survival` | Skip (one break event clears up to 27 blocks and drops items without region checks) | [Bloxdhub](https://bloxdhub.com/workshop/super-pickaxe-m4502) |
| [UPDATED] Durability Mod | lincolnearley | `survival` | Under review: broad durability feature; API/event behavior and null safety need tests | [Bloxdhub](https://bloxdhub.com/workshop/updated-durability-mod-m1890) |
| Take the L Emote | ThatOneKidYa | `cosmetic` | Deprioritized (5 uses in listing snapshot; below popularity cutoff) | [Bloxdhub](https://bloxdhub.com/workshop/take-the-l-emote-m8136) |
| Ultimate Admin Commands [UPD] | FuzzyBadger847092 | `admin` | Pending permission/safety review (771 uses, listing snapshot 2026-12-22) | [Bloxdhub](https://bloxdhub.com/workshop/ultimate-admin-commands-upd-m671) |
| Shield! (debug mode) (the original mod!) | BlueNoob | `pvp` | Skip (tick loop repeatedly sets shield amount and updates attachments; does not prevent damage) | [Bloxdhub](https://bloxdhub.com/workshop/shield-debug-mode-the-original-mod-m439) |
| Mace | friedeggies | `pvp` | Skip (fixed bonus damage based on fractional height, not a fall; resets attacker velocity to 20 and emits 100 particles/hit) | [Bloxdhub](https://bloxdhub.com/workshop/mace-m101) |
| Quest Giving NPCs! | GreatJake | `minigames` | Skip (recurring per-player NPC group spawns have no global population cap) | [Bloxdhub](https://bloxdhub.com/workshop/quest-giving-npcs-m1606) |
| Lucky Mod | SLRMiko | `pvp` | Deprioritized (0 uses in listing snapshot; below popularity cutoff) | [Bloxdhub](https://bloxdhub.com/workshop/lucky-mod-m8134) |
| Wither | Planterus | `mobs` | Skip (summonable by any player; high-frequency AI/mesh work, RPG/launcher attacks and oversized guaranteed rewards; comments report variant failures; 653 uses snapshot 2026-12-23) | [Bloxdhub](https://bloxdhub.com/workshop/m3282) |
| World Edit - Terrain Paintbrush and Smoothbrush | Lsagon | `building` | Skip (unrestricted block editing; no evident role gate or bounds in source) (681 uses, listing snapshot 2026-12-22) | [Bloxdhub](https://bloxdhub.com/workshop/world-edit-terrain-paintbrush-and-smoothbrush-m297) |
| YT rank + Super Rank | deleted_3526 | `cosmetic` | Under review: safe chat prefix for one hard-coded name; undeclared global and limited scope | [Bloxdhub](https://bloxdhub.com/workshop/yt-rank-super-rank-m134) |
| The best Npc [UPDATE] | ONIMARU | `mobs` | Deprioritized (9 uses in listing snapshot; below popularity cutoff) | [Bloxdhub](https://bloxdhub.com/workshop/the-best-npc-update-m8133) |
| Ender Pearl Stasis Chamber | friedeggies | `survival` | Skip (anyone can trigger the chamber and teleport its owner; no cleanup on owner leave) (562 uses, listing snapshot 2026-12-22) | [Bloxdhub](https://bloxdhub.com/workshop/ender-pearl-stasis-chamber-o-m4402) |
| Durability SMP code Guide!!! | ItzBiury | `survival` | Under review: durability HUD bug reported; fragile callback assumptions and hidden chest persistence need isolation (780 uses snapshot 2026-12-23) | [Bloxdhub](https://bloxdhub.com/workshop/durability-smp-code-guide-m2582) |
| Toxic Matter | Exo_the_mango | `survival` | Deprioritized (1 use in listing snapshot; below popularity cutoff) | [Bloxdhub](https://bloxdhub.com/workshop/toxic-matter-m8132) |
| Guard NPC | sansyoshi | `mobs` / `admin` | Skip (55 damage, 64-block hostility radii and `onDeathAura` 405) | [Bloxdhub](https://bloxdhub.com/workshop/guard-npc-m1042) |
| REDSTONE | lincolnearley | `building` | Pending source review (690 uses, listing snapshot 2026-12-22) | [Bloxdhub](https://bloxdhub.com/workshop/redstone-m764) |
| [Effortless Building mod remake](mods/building/effortless-building-mod-remake/) | mustarddd | `building` | Collected with 4,000-block cap, creative gate, and VM tests; region permissions still need world-owner review (727 uses, snapshot 2026-12-22) | [Bloxdhub](https://bloxdhub.com/workshop/effortless-building-mod-remake-m1968) |
| Better Survival | CaptainAlexblox | `survival` | Deprioritized (1 use in listing snapshot; bundle duplicates existing mods) | [Bloxdhub](https://bloxdhub.com/workshop/better-survival-m8131) |
| ORBITAL-STRIKE CANNON!!! | Lsagon | `pvp` | Pending source/destructive-impact review (988 uses, listing snapshot 2026-12-22) | [Bloxdhub](https://bloxdhub.com/workshop/orbital-strike-cannon-m464) |
| Custom Skin Bundle! | GreatJake | `cosmetic` | Under review: page provides six head-skin calls but claims five code blocks; casing/API setup need validation | [Bloxdhub](https://bloxdhub.com/workshop/custom-skin-bundle-m516) |
| Planes Mod | Lokopoko | `items` / `weapon` | Skip (source never activates/assigns a plane; contains unbounded Nuke damage, 200 impulse and disables fall damage; 692 uses snapshot 2026-12-23) | [Bloxdhub](https://bloxdhub.com/workshop/planes-mod-m1001) |
| [ULTIMATE Mace Mod](mods/pvp/ultimate-mace-mod/) | lincolnearley | `pvp` | Existing collected v1.21 source rechecked; max 500 damage and temporary invincibility merit balance/API regression tests (870 uses snapshot 2026-12-23) | [Bloxdhub](https://bloxdhub.com/workshop/ultimate-mace-mod-m1999) |
| Special Admin Commands \| Bloxd.io World Code😍 | RBee_ | `admin` | Untested raw dump in `workshop-intake/untested-codes/special-admin-commands-bloxdio-world-code-m4955/`; analysis deferred | [Bloxdhub](https://bloxdhub.com/workshop/special-admin-commands-bloxdio-world-code-m4955) |

See [REVIEWS.md](REVIEWS.md) for full review notes and technical evaluations. See [WORKSHOP-ROADMAP.md](WORKSHOP-ROADMAP.md) for intake/review policy and [WORKSHOP-INVENTORY.csv](WORKSHOP-INVENTORY.csv) for the current deduplicated showcase ledger.
