# Bloxdhub Workshop coverage roadmap

**Goal:** build a broad, useful index of Bloxdhub Workshop mod/code showcases—not to mirror every upload blindly. The user estimates the mod/code catalog is around 1,000 items; this repository currently has 33 catalog entries and source for 17 distinct showcases (18 source files, including a fixed variant).

## Collection rules

1. Enumerate Workshop mod showcases in stable batches and record each item in `README.md` with its creator, category, disposition, and canonical Workshop link.
2. Screen code before recommending it. Prefer useful, maintainable, safe additions; document why items are skipped or need more review.
3. Add full code only for worthwhile items, preserving creator attribution and permission notes. Do not imply the repository contains every source merely because its showcase is indexed.
4. Record whether conclusions come from code inspection, mock tests, or user-reported in-game testing. Never label a mock test as an in-game test.
5. Keep a pending queue for large or multi-part sources and finish the static review before deciding whether to collect them.

## Current pass

- Catalog entries: 33 (see `README.md`). This is a curated partial index, not site-wide coverage.
- Collected showcases: 17 distinct mod directories with published source; the durability fixed copy is an additional source variant.
- New code collections: Free.Skins!!! and Ore Alert (Staff Only), each with setup notes and a small VM smoke test.
- Preliminary queue: More Animals (fixed), a 25-part script. Full source review is pending before any decision to add it.
- Screened out in the latest batch: outdated Free Hyper Rank, unrestricted World Edit, fragile sample Shop, More Capes callback conflicts, high-impact Black Hole Staff, Beacons effect ownership/performance concerns, unconsented player swapping, shapeshift slot overwrite, and the Nether portal/chunk-generation risks.

## Counting limitation

The public Workshop view does not expose a reliable total or a simple numbered page count in its rendered listings. The site sitemap includes unrelated page types and its fetch chunks are not item counts. Until the Workshop inventory can be enumerated by stable item IDs, do not claim this index is exhaustive or use a guessed total as the measured count.
