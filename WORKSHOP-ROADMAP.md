# Bloxdhub Workshop coverage roadmap

**Goal:** intake and review source code from Bloxdhub Workshop mod/code showcases one by one; reject bad entries and keep useful ones. The user estimates around 1,000 showcase codes. The metadata ledger currently has 70 unique entries. Separately, the curated `mods/` tree has 20 distinct showcase sources (21 files including a fixed variant), and 14 previously reviewed source transcriptions remain in their legacy folders.

## Collection rules

1. Phase 1 is raw intake only: save each complete source verbatim under `workshop-intake/untested-codes/<stable-item-id>/` with `SOURCE.md`; update that folder's `INVENTORY.csv`. Do not analyze or curate during this phase. Keep each showcase's ID/slug, title, creator, usage snapshot/date, URL, and source file list; deduplicate by stable ID.
2. Build the bulk source intake first, using the live scrollable Workshop listings. The user estimates around 1,000 codes; verify the target against the exhausted unique-ID inventory, and distinguish complete captures from partial fetches. Do not report completeness based on sitemap chunks or one listing batch.
3. After a batch is dumped, switch to phase 2: analyze files one by one in descending displayed uses, record findings in `WORKSHOP-INVENTORY.csv`, reject bad entries, and promote useful ones into `mods/`. Keep raw dumps unchanged for audit.
4. Treat Workshop uploads as free to reuse for this project per the user's direction. Intake the actual source code, preserve the original showcase URL/creator attribution, then analyze and filter it. Reject code that is harmful, broken, redundant, or not useful; add only useful, safe code to the curated collection. Keep a record of review findings and distinguish source intake from acceptance.
5. Record whether conclusions come from code inspection, mock tests, or user-reported in-game testing. Never label a mock test as an in-game test.
6. Keep a pending queue for large or multi-part sources and finish static review before deciding whether to add them to the curated source collection.

## Current pass

- `WORKSHOP-INVENTORY.csv` contains 70 unique showcase records; it remains a partial inventory, not a complete enumeration. Sire's orbitals (596 uses), Working Artillery (512 uses), and More Animals (99 uses) are newly tracked candidates; their full live code-page chunks have been fetched, but raw source files are not yet persisted, so they do not count as captures.
- `workshop-intake/untested-codes/INVENTORY.csv` has 60 unique records: 28 are explicitly labeled as copies of previously screened sources, while 32 are labeled as fresh page captures. These are ledger labels, not a verified count of distinct, complete, eligible captures; verify source/page completeness and the approximately 50-use threshold before counting toward the user's batch target. The recent reconciliation removed seven unsupported fresh-complete claims.
- Once raw intake is complete, resume analysis by displayed-use order. The next known review queue begins with Mega Admin Commands and Totem (~1.5k each), then cool sets and tools (1.2k), YT rank + Super Rank (963), and remaining pending entries. Counts are dated snapshots, not a live ranking.
- Fourteen complete code transcriptions are in `workshop-intake/`; Effortless Building and NOT ENOUGH ANIMATIONS!! have also been promoted to `mods/` after three VM tests each. Five other captures remain pending API/mock review; seven are rejected. Two large sources were reviewed and rejected without source files, and More Structures fetch output was truncated.
- Per the user's direction, intake code for analysis; preserve attribution/links. Only complete saved files count toward the 1,000-code target. Intake records remain separate from accepted mods in `mods/`.
- Curated collection: 20 distinct showcase sources (21 files including the fixed durability variant). The 14 intake transcriptions are tracked separately; two accepted items have review copies there.
- New code collections: Free.Skins!!!, Ore Alert (Staff Only), and Hunger System, each with setup notes and VM smoke tests.
- Preliminary queue: More Animals (fixed), a 25-part script. Full source review is pending before any decision to add it.
- Screened out in the latest batch: outdated Free Hyper Rank, unrestricted World Edit, fragile sample Shop, More Capes callback conflicts, high-impact Black Hole Staff, Beacons effect ownership/performance concerns, unconsented player swapping, shapeshift slot overwrite, and the Nether portal/chunk-generation risks.

## Counting method

The public Workshop view uses scrollable listings rather than a reliable total/numbered-page indicator. Use the live scrollable listings as the inventory source, continue through each batch until exhaustion, and deduplicate overlapping sort/filter results by stable item ID or slug. The site sitemap includes unrelated page types and its fetch chunks are not item counts. Do not call the index exhaustive or report a final total until the scrollable inventory has been exhausted.
