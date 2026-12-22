# Bloxdhub Workshop coverage roadmap

**Goal:** build a broad, useful index of Bloxdhub Workshop mod/code showcases—not to mirror every upload blindly. The user estimates the mod/code catalog is around 1,000 items; this repository currently has 33 catalog entries and source for 17 distinct showcases (18 source files, including a fixed variant).

## Collection rules

1. Enumerate Workshop mod showcases by scrolling the live listings to exhaustion, using available sort/filter views as overlapping batches. Record each item in `README.md` with its creator, category, disposition, and canonical Workshop link; deduplicate by stable Workshop slug/item ID.
2. Track cumulative unique showcases screened separately from source files actually collected. Do not treat sitemap chunks, a single rendered scroll batch, or the current catalog size as the site-wide total.
3. Screen code before recommending it. Prefer useful, maintainable, safe additions; document why items are skipped or need more review.
4. Add full code only for worthwhile items, preserving creator attribution and permission notes. Do not imply the repository contains every source merely because its showcase is indexed.
5. Record whether conclusions come from code inspection, mock tests, or user-reported in-game testing. Never label a mock test as an in-game test.
6. Keep a pending queue for large or multi-part sources and finish the static review before deciding whether to collect them.

## Current pass

- Catalog entries: 64 (see `README.md`), including 30 records added from the latest popular-listing batch. This is a curated partial index, not site-wide coverage; the 27 marked pending still need source review.
- Collected showcases: 18 distinct mods with published source; the durability fixed copy is an additional source variant (19 source files total).
- New code collections: Free.Skins!!!, Ore Alert (Staff Only), and Hunger System, each with setup notes and VM smoke tests.
- Preliminary queue: More Animals (fixed), a 25-part script. Full source review is pending before any decision to add it.
- Screened out in the latest batch: outdated Free Hyper Rank, unrestricted World Edit, fragile sample Shop, More Capes callback conflicts, high-impact Black Hole Staff, Beacons effect ownership/performance concerns, unconsented player swapping, shapeshift slot overwrite, and the Nether portal/chunk-generation risks.

## Counting method

The public Workshop view uses scrollable listings rather than a reliable total/numbered-page indicator. Use the live scrollable listings as the inventory source, continue through each batch until exhaustion, and deduplicate overlapping sort/filter results by stable item ID or slug. The site sitemap includes unrelated page types and its fetch chunks are not item counts. Do not call the index exhaustive or report a final total until the scrollable inventory has been exhausted.
