# Asset Provenance — inv-annisa-wawan

All artwork in `src/assets/cutouts.webp` and `src/assets/surfaces.webp` was newly generated specifically for **The Engagement of Annisa & Wawan** in an airy, slender, refined hand-painted bridal gouache baby-blue & royal-navy aesthetic. It keeps the delicate arching composition and restrained subtle ribbon bows solely at the upper backdrop corners (plus the embossed envelope wax seal), showcases dainty bouquet-matched florals (mauve Phalaenopsis orchids with crimson lips, petite plum lilies, soft peach-blush anthuriums, cornflower-blue/lavender/blush roses, tiny pastel-pink pom-pom buds, and fine airy vertical blush-white amaranthus wisps), keeps the dainty floral porcelain urn on the closed envelope cover, and places symmetrical glowing blue-and-ivory porcelain candle lanterns flanking the interior 3D centerpiece.

## Packing & iOS Performance Standards
- Packed via `pack_annisa_wawan_assets.py` keeping both `cutouts.webp` and `surfaces.webp` strictly under WebKit's `2048px` hardware tile limit.
- Smooth `#fffefb` die-cut paper borders are pre-baked directly into standing pop-up sprites (`main` and `flowers`) with transparent interior openings, eliminating runtime CSS/SVG GPU drop-shadow filters.
- Audio (`src/assets/bgm.mp3`) was extracted from `https://www.youtube.com/watch?v=_5skmdVgiUc` (*Utha Likumahuwa — Sesaat Kau Hadir*) with a `1.0s` fade-in and encoded to `128 kbps` stereo MP3.
