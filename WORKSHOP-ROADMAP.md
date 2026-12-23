# Bloxdhub Workshop coverage roadmap

**Goal:** intake and review source code from Bloxdhub Workshop mod/code showcases one by one; reject bad entries and keep useful ones. The user estimates around 1,000 showcase codes. The metadata ledger currently has 65 entries. Separately, the curated `mods/` tree has 20 distinct showcase sources (21 files including a fixed variant), and `workshop-intake/` has 14 complete source transcriptions (35 files across both areas, including two accepted showcases' review copies).

## Collection rules

1. Build a complete metadata intake from the live scrollable Workshop listings before judging the whole catalog. Record each showcase's stable item ID/slug, title, creator, category, displayed uses (with snapshot date), and canonical URL in `WORKSHOP-INVENTORY.csv`; deduplicate overlaps from sort/filter views.
2. Intake all showcase references regardless of popularity, then review source one item at a time in descending displayed-use order so the most-used work gets examined first. The user estimates about 1,000 code/mod showcases; verify the final count from the exhausted unique-ID inventory rather than assuming it.
3. Track inventory rows, reviewed items, and source files as separate counts. Do not treat sitemap chunks, one scroll batch, or README catalog size as the site-wide total.
4. Treat Workshop uploads as free to reuse for this project per the user's direction. Intake the actual source code, preserve the original showcase URL/creator attribution, then analyze and filter it. Reject code that is harmful, broken, redundant, or not useful; add only useful, safe code to the curated collection. Keep a record of review findings and distinguish source intake from acceptance.
5. Record whether conclusions come from code inspection, mock tests, or user-reported in-game testing. Never label a mock test as an in-game test.
6. Keep a pending queue for large or multi-part sources and finish static review before deciding whether to add them to the curated source collection.

## Current pass

- `WORKSHOP-INVENTORY.csv` contains 65 currently known unique showcases, including a 30-item popularity-listing batch. Thirty rows have use-count snapshots; 23 of that batch showed at least 500 uses. This is still only a partial inventory.
- Continue the open review queue in descending dated uses: Mega Admin Commands and Totem (about 1.5k each), cool sets and tools (1.2k), YT rank + Super Rank (963), Ultimate Mace regression (870, already collected), Custom Skin Bundle (783), Durability SMP guide (780), Ultimate Admin Commands (771), then REDSTONE (690). NOT ENOUGH ANIMATIONS!! was accepted; Spear PvP Kit was rejected. Counts are dated snapshots, not a live ranking.
- Fourteen complete code transcriptions are in `workshop-intake/`; Effortless Building and NOT ENOUGH ANIMATIONS!! have also been promoted to `mods/` after three VM tests each. Five other captures remain pending API/mock review; seven are rejected. Two large sources were reviewed and rejected without source files, and More Structures fetch output was truncated.
- Per the user's direction, intake code for analysis; preserve attribution/links. Only complete saved files count toward the 1,000-code target. Intake records remain separate from accepted mods in `mods/`.
- Curated collection: 20 distinct showcase sources (21 files including the fixed durability variant). The 14 intake transcriptions are tracked separately; two accepted items have review copies there.
- New code collections: Free.Skins!!!, Ore Alert (Staff Only), and Hunger System, each with setup notes and VM smoke tests.
- Preliminary queue: More Animals (fixed), a 25-part script. Full source review is pending before any decision to add it.
- Screened out in the latest batch: outdated Free Hyper Rank, unrestricted World Edit, fragile sample Shop, More Capes callback conflicts, high-impact Black Hole Staff, Beacons effect ownership/performance concerns, unconsented player swapping, shapeshift slot overwrite, and the Nether portal/chunk-generation risks.

## Counting method

The public Workshop view uses scrollable listings rather than a reliable total/numbered-page indicator. Use the live scrollable listings as the inventory source, continue through each batch until exhaustion, and deduplicate overlapping sort/filter results by stable item ID or slug. The site sitemap includes unrelated page types and its fetch chunks are not item counts. Do not call the index exhaustive or report a final total until the scrollable inventory has been exhausted.
