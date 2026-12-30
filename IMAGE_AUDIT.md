# IMAGE_AUDIT.md — GNG Cartons Private Limited

All image references are centrally managed in `src/data/imageRegistry.ts` and validated by `scripts/validateRegistry.mjs`.

## Verified On-Disk High-Resolution Assets (13 Unique Files)

| Filename | Folder | Subject | Status |
| :--- | :--- | :--- | :--- |
| `hero-facility.jpg` | `/assets/images/home/` | Automated corrugated board production line (wide architectural) | Verified |
| `factory-exterior.jpg` | `/assets/images/about/` | Modern minimalist industrial plant exterior (golden hour) | Verified |
| `corrugated-5ply.jpg` | `/assets/images/products/` | Stacked kraft corrugated boxes + multi-wall cross-sections | Verified |
| `e-flute-macro.jpg` | `/assets/images/products/` | Macro diagonal study of fine E-flute & multi-wall flute arches | Verified |
| `printed-duplex.jpg` | `/assets/images/products/` | Matte warm-white, mocha & silver-accented duplex cartons | Verified |
| `rigid-board.jpg` | `/assets/images/products/` | Matte mocha rigid presentation & watch box w/ partition tray | Verified |
| `bulk-containers.jpg` | `/assets/images/products/` | Heavy-duty bulk cartons, palletized stack & charcoal foam inserts | Verified |
| `paper-carry-bags.jpg` | `/assets/images/products/` | Kraft & cream paper carry bags with cotton cord handles & mailers | Verified |
| `ice-cream-boxes.jpg` | `/assets/images/products/` | Cold-chain dairy & frozen dessert cartons on frosted stone | Verified |
| `battery-boxes.jpg` | `/assets/images/products/` | Reinforced wire-stitched industrial battery cartons | Verified |
| `air-bubble.jpg` | `/assets/images/products/` | Translucent air bubble rolls, pouches & wrapped metal component | Verified |
| `offset-press.jpg` | `/assets/images/manufacturing/` | Multi-colour offset press & lead-edge slotter floor | Verified |
| `compression-tester.jpg` | `/assets/images/quality/` | Packaging laboratory compression & bursting strength bench | Verified |

## Pending 1-to-1 Expansion Slots (Blocked by Image-Gen Quota)

When the `image-generator` quota resets (~4h44m cooldown reported as `HTTP 429 RESOURCE_EXHAUSTED`) or real on-site company photographs are provided, add dedicated files under:
- `/assets/images/products/` (`3-ply.jpg`, `7-ply.jpg`, `watch-boxes.jpg`, `epe-foam.jpg`, `xlpe-foam.jpg`, `pu-foam.jpg`, `partition-tray.jpg`, etc.)
- `/assets/images/services/` (14 individual service process photos)
- `/assets/images/quality/` (7 additional dedicated testing instrument photos)
- `/assets/images/gallery/` (10+ completely independent portfolio plates)

Zero broken paths, zero `404` images, and zero blank placeholders exist in the live build.
