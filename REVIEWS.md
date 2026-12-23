# Bloxdhub Code Reviews

Reviewed 2026-12-22. `Worth collecting` and `Skip` entries are based on code review; `Maybe` entries are preliminary screens where full-source or permission review may still be pending. The maintainer has confirmed Jujutsu Bloxd works in-game; automated checks listed below are mock-world tests. Other review notes are static analysis unless stated otherwise. The reviews themselves contain no mod code. Creators keep ownership of their work ([Bloxdhub terms](https://bloxdhub.com/terms), section 5.2).

To see a mod's code, add `/code` to its workshop address.

### Worth collecting

| Mod | Creator | Category | Why | Watch out for | Permission stated in code |
| --- | --- | --- | --- | --- | --- |
| [Realistic Tree Physics! V2](https://bloxdhub.com/workshop/realistic-tree-physics-v2-m6797) | FyreGoose | `survival` | Settings at the top. Keeps existing `tick` and `onPlayerChangeBlock` code working. | Paste it after other mods. Falling trees deal 40 damage to any player they hit. | Yes, with credit |
| [Item Frames [UPD]](https://bloxdhub.com/workshop/item-frames-upd-m7640) | zachy | `building` | Craftable, saves frames, handles many edge cases. | Minified, so hard to edit. Takes over two paintball items and many callbacks. | None found |
| [Durability code with mending](https://bloxdhub.com/workshop/durability-code-with-mending-m6398) | EliteEstarProYT | `survival` | Covers many tools, weapons and armour, with a durability bar and XP mending. | Pickaxe bug (fixed copy provided). | None found |
| [Hunger System](https://bloxdhub.com/workshop/working-hunger-system-m611) | GreatJake | `survival` | Food-based hunger bar with jump/time decay and starvation debuffs; mock-tested food use and decay. | Replaces five callbacks; in-memory state resets; removes Poisoned/Slowness regardless of who applied them. | Credit in source; no license found |
| [Crystal PvP Kit](https://bloxdhub.com/workshop/crystal-pvp-kit-m2820) | friedeggies | `pvp` | Crystals, anchors and totems in readable code. | Anchors destroy nearby blocks. A respawn point stays after its anchor is destroyed. | None found |
| [Armor HUD](https://bloxdhub.com/workshop/armor-hud-m542) | Pillagerplayz | `cosmetic` | Very small, does one job. | The sword icon may not update when only the selected slot changes. | None found |
| [Long Range Teleporter](https://bloxdhub.com/workshop/long-range-teleporter-m31) | Crownix | `survival` | Readable, checks for a safe landing spot. | Says 600 blocks, but the code stops at 480. Every player gets one, with no cooldown. It can miss thin walls. | None found |
| [Turtles!](https://bloxdhub.com/workshop/turtles-m5819) | RedTurtle | `mobs` | Full custom mob AI with swimming, taming, riding, mob catching, and DB persistence. | Uses 9 mesh entities per turtle. Overrides many interaction and lifecycle events. | None found |
| [Sire's better nukes [UPD V1.2]](https://bloxdhub.com/workshop/sires-better-nukesupd-v12-m2704) | Sire_XD | `pvp` | 7 nuclear bomb variants with visual craters, radiation fallout, and black hole singularity physics. | Highly destructive terrain destruction; adds persistent radiation zones. | None found |
| [Custom Music! Autumn Adventure!](https://bloxdhub.com/workshop/custom-music-autumn-adventure-m5348) | RedTurtle | `cosmetic` | 32-beat polyphonic music playback engine using Bloxd sound effects and note frequencies. | Global broadcast sounds heard everywhere in the world. | None found |
| [All Cosmetics and Characters](https://bloxdhub.com/workshop/all-cosmetics-and-characters-m8026) | Aztec | `cosmetic` | Comprehensive character texture database for spawning NPC avatars via Code Blocks. | Intended to be extracted one character snippet at a time. | None found |
| [orbital strike cannon real](https://bloxdhub.com/workshop/orbital-strike-cannon-real-m765) | radhakrishnanj | `pvp` | Concentric explosive ring strikes and deep vertical TNT shaft drilling via special arrows. | Blocks all other mob spawns with `onWorldAttemptSpawnMob`. | None found |
| [Chairs!](https://bloxdhub.com/workshop/chairs-m6666) | RedTurtle | `building` | Working 18-piece swivel office chairs with custom sit, stand, and rolling animations. | High mesh entity count per chair (18 pieces). | None found |
| [Updated Cats!](https://bloxdhub.com/workshop/updated-cats-m6971) | RedTurtle | `mobs` | Realistic cat behaviors: finding nearby beds, sleeping with body roll animations, and feeding animations. | Requires in-game Cat / Wildcat mob entities. | None found |
| [ULTIMATE Mace Mod](https://bloxdhub.com/workshop/ultimate-mace-mod-m1999) | lincolnearley | `pvp` | Complete smash-attack mace combat system with fall scaling, bounce dynamics, particle shockwaves, and recipes. | Grants temporary invulnerability during hits. | None found |
| [Free.Skins!!!](https://bloxdhub.com/workshop/freeskins-m8141) | sir_groxYT | `cosmetic` | Twelve preset cosmetic looks applied to a following mesh; dropdown and chat command. | Hides the default avatar; join/setup callback replacement; players online during load need to rejoin. Mesh API behavior needs in-game verification. | No reuse permission found; ask creator |
| [Ore Alert (Staff Only)](https://bloxdhub.com/workshop/ore-alert-staff-only-m8140) | FraseTheDoctor | `admin` | Simple ore-break notifier to a configurable list of staff. | Default staff list is only `["S"]`; exact case-sensitive entity-name matching; takes over `onPlayerChangeBlock`; not an x-ray detector. | No reuse permission found; ask creator |

### Maybe

| Mod | Creator | Notes | Permission stated in code |
| --- | --- | --- | --- |
| [More animals (fixed)](https://bloxdhub.com/workshop/more-animals-fixed-m7083) | Surly | Promising 39-animal expansion, but the published source spans 25 code chunks. Initial source inspection shows pet attackers can target players and includes broad mob AI/persistence behavior; full source review needed before deciding to collect. | Poster comments credit Fox_Mofu as the original; permission for this repost not assessed |
| [Jujutsu Bloxd](https://bloxdhub.com/workshop/jujutsu-bloxd-m6226) | Lokopoko / DraugrStudios | Full source collected from 24 external parts; assembled in `mods/pvp/jujutsu-bloxd/world-code.js` (formatted) with a 150 KB compact install copy. Assembly syntax defects, two queue/function name collisions (scheduler and mesh cleanup), finger-consumption issues, and partial armor-purchase handling were corrected. Node syntax, selected ESLint checks, and 15 mock VM tests covering startup, scheduler, terrain-gated domain activation, move dispatch, inventory handling, and purchases pass. The maintainer confirms the mod works in-game; the mock suite does not independently validate runtime/API behavior or server performance. Startup/join code enables `canAttack`, potentially overriding the world's PvP setting; temporary terrain restoration is in-memory and a reload may leave blocks missing. Abbreviated identifiers and extensive callback wrapping complicate maintenance and compatibility. | No reuse permission found; ask creator |

### Skip

| Mod | Creator | Why |
| --- | --- | --- |
| [ALL THE TITTLES IN BLOXD.IO (V6.00) UPDATE](https://bloxdhub.com/workshop/all-the-tittles-in-bloxdio-v600-update-m3562) | TechKing531 | Top-level code references undefined `myId` outside functions, and chat formatting is hardcoded to a specific player name. |
| [67 mob](https://bloxdhub.com/workshop/67-mob-m8027) | ilja_YT | Non-functional placeholder (`Not`). |
| [Grappling Hook](https://bloxdhub.com/workshop/grappling-hook-m8142) | FraseTheDoctor | Launches the player where they look. No hook, block check or cooldown. |
| [Secret Armors!](https://bloxdhub.com/workshop/secret-armors-m7794) | _MRAYYAN__ | Ten `api.giveItem` lines. Useful only as a list of item names. |
| [NULL'S GEAR](https://bloxdhub.com/workshop/nulls-gear-m8135) | dragonslayer_GOD | Trivial chat trigger (`!die`) that gives pre-enchanted gear. |
| [vampire mod](https://bloxdhub.com/workshop/vampire-mod-m8138) | dragonslayer_GOD | Basic give item script (`!blood`). |
| [World Edit - Terrain Paintbrush and Smoothbrush](https://bloxdhub.com/workshop/world-edit-terrain-paintbrush-and-smoothbrush-m297) | Lsagon | The tool allows player-configured sphere radii and terrain smoothing, queues block writes, and has no visible permission gate or upper bounds on radius/speed. High griefing and server-load potential. |
| [Ender Pearl Stasis Chamber](https://bloxdhub.com/workshop/ender-pearl-stasis-chamber-o-m4402) | friedeggies | Any player using the trapdoor can activate an existing chamber and teleport its stored owner; item removal is not verified and there is no owner-leave cleanup. |
| [Better Survival](https://bloxdhub.com/workshop/better-survival-m8131) | CaptainAlexblox | The listing describes a bundle of mods already represented in this repo rather than a distinct new mechanic. |
| [Free Hyper Rank](https://bloxdhub.com/workshop/free-hyper-rank-check-description-for-this-codes-perks-m7484) | Cannoli | Name/chat tag only, not an actual rank; the page says its HYPER tag is inaccurate compared with current Hyper Rank, and the code does not grant the other perks. Its code still uses `bolt`/`zap` icons; the user believes dev and Hyper Rank icons were removed, and the creator warns the tag no longer matches the current rank styling. |
| [World edit Code !!](https://bloxdhub.com/workshop/world-edit-code-m2602) | itarQ_ | Powerful shape/terrain generation, but any player can enqueue arbitrary radii or terrain dimensions; commands have no role gate, per-job bounds, or queue limit. Potential for griefing and server load. |
| [Shop code](https://bloxdhub.com/workshop/shop-code-m1153) | PVP_Rowdy_yt | Small two-item shop example, but it replaces `onPlayerBoughtShopItem`, assumes a particular rich-text layout for price parsing, and grants the item after a balance check without verifying payment removal. Not a safe general-purpose shop. |
| [More Capes! (Updated)](https://bloxdhub.com/workshop/more-capes-updated-m7426) | _MRAYYAN__ | Cosmetic attachment script; it assigns `onPlayerChat`, `tick`, and `onPlayerLeave`, so it conflicts with other mods, and processes every chat message as a cape command. The rainbow sequence includes only eight colors despite additional manual cape names. | None found |
| [Black Hole Staff](https://bloxdhub.com/workshop/black-hole-staff-m5076) | aaaaaaaaaaaaaaaa | Applies velocity and freezing effects to nearby players and mobs, with high-volume particle effects; substantial griefing/performance risk for public worlds. | None found |
| [The Teleportation Rod](https://bloxdhub.com/workshop/the-teleportation-rod-m2617) | BloxdFlame | `onPlayerClick` swaps the user with the first player within 20 blocks (not necessarily the closest), without target consent or safe-landing checks. The source labels the rod as a 15-by-15 effect, but the code checks 3D distance ≤20 for players and ≤15 for mobs. | None found |
| [The infinitely extending Nether](https://bloxdhub.com/workshop/the-infinitely-extending-nether-m3100) | VeryNowZ | The creator warns portal linkage can create stacked portals; comments report slow chunk generation and lag. Not collected pending code-level review and safer portal handling. | Not assessed |
| [Become any mob! (Fixed)](https://bloxdhub.com/workshop/become-any-mob-fixed-m507) | Shark | The join handler unconditionally replaces inventory slots 0 and 1 with shapeshift tools, risking loss of players' held items. Its callbacks also override join, leave, chat, attack, and alt-action handlers. | None found |
| [BEACONS In Bloxd!!!](https://bloxdhub.com/workshop/beacons-in-bloxd-m2637) | GreatJake | The six beacon buffs are interesting, but every player tick removes these effect types whenever the mod does not see its own selected beacon buff, potentially cancelling effects from other code. Dirty-beacon rescans inspect expanding square layers up to 50 blocks deep and can perform a very large number of block reads per beacon. Not a safe lightweight add-on without performance/effect ownership fixes. | Credit requested in source |

### Durability pickaxe bug

The pickaxe material list has Moonstone before Gold, but the numbers are in a different order:

| Material | Pickaxe | Axe |
| --- | --- | --- |
| Gold | 1561 | 32 |
| Diamond | 2031 | 1561 |
| Moonstone | 32 | 2031 |

The axe values look like the intended ones. Moving `"Moonstone"` to just after `"Diamond"` in the pickaxe `materials` list makes the two match.

### Combining mods

Most of these define the same callbacks, such as `onPlayerJoin` or `tick`. If two are pasted together, the later one usually replaces the earlier one, so they need merging. Realistic Tree Physics is the exception for the two callbacks it uses.
