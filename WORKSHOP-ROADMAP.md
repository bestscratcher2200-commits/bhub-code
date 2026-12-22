# Bloxdhub Workshop coverage roadmap

**Goal:** build a broad, useful index of Bloxdhub Workshop mod/code showcases—not to mirror every upload blindly. The user estimates the mod/code catalog is around 1,000 items; this repository currently has 33 catalog entries and source for 17 distinct showcases (18 source files, including a fixed variant).

## Collection rules

1. Build a complete metadata intake from the live scrollable Workshop listings before judging the whole catalog. Record each showcase's stable item ID/slug, title, creator, category, displayed uses (with snapshot date), and canonical URL in `WORKSHOP-INVENTORY.csv`; deduplicate overlaps from sort/filter views.
2. Intake all showcase references regardless of popularity, then review source one item at a time in descending displayed-use order so the most-used work gets examined first. The user estimates about 1,000 code/mod showcases; verify the final count from the exhausted unique-ID inventory rather than assuming it.
3. Track inventory rows, reviewed items, and source files as separate counts. Do not treat sitemap chunks, one scroll batch, or README catalog size as the site-wide total.
4. Screen code before recommending or preserving it. Public visibility does not itself grant permission to republish; retain attribution and permission/license notes, and keep source as a link/review reference unless reuse is allowed.
5. Record whether conclusions come from code inspection, mock tests, or user-reported in-game testing. Never label a mock test as an in-game test.
6. Keep a pending queue for large or multi-part sources and finish static review before deciding whether to add them to the curated source collection.

## Current pass

- `WORKSHOP-INVENTORY.csv` is seeded with the 64 currently known unique showcases, including a 30-item popularity-listing batch. Thirty rows have use-count snapshots; 23 of that batch showed at least 500 uses. This is an intake seed, not a complete site inventory.
- Review queue is descending by observed uses: NOT ENOUGH ANIMATIONS!! (2.8k), Spear PvP Kit (2.5k), then the ~1.5k-use showcases. Counts are dated snapshots, not a live ranking.
- Source links are staged for review; full source should only be retained in the repository when licensing/permission allows. The overall inventory is still far from the user's estimated ~1,000 showcases.
- Collected showcases: 18 distinct mods with published source; the durability fixed copy is an additional source variant (19 source files total).
- New code collections: Free.Skins!!!, Ore Alert (Staff Only), and Hunger System, each with setup notes and VM smoke tests.
- Preliminary queue: More Animals (fixed), a 25-part script. Full source review is pending before any decision to add it.
- Screened out in the latest batch: outdated Free Hyper Rank, unrestricted World Edit, fragile sample Shop, More Capes callback conflicts, high-impact Black Hole Staff, Beacons effect ownership/performance concerns, unconsented player swapping, shapeshift slot overwrite, and the Nether portal/chunk-generation risks.

## Counting method

The public Workshop view uses scrollable listings rather than a reliable total/numbered-page indicator. Use the live scrollable listings as the inventory source, continue through each batch until exhaustion, and deduplicate overlapping sort/filter results by stable item ID or slug. The site sitemap includes unrelated page types and its fetch chunks are not item counts. Do not call the index exhaustive or report a final total until the scrollable inventory has been exhausted.
