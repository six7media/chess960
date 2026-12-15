# Asset ledger

One row per shipped font, image, icon, sound, video or generated asset (D-05, D-07). The `release-public-source` skill reads this file for third-party notices.

| File | What it is | Source (URL or tool) | Author or model | Licence | Attribution text | Added | Notes |
|---|---|---|---|---|---|---|---|
| `public/pieces/*.svg` (12 files) | Chess piece set "cburnett" | https://github.com/lichess-org/lila/tree/master/public/piece/cburnett, commit 8f16c305d51d | Colin M.L. Burnett | GPL-2.0-or-later | "Chess pieces by Colin M.L. Burnett, GPL-2.0-or-later" | 2026-11-12 | Unchanged files; 6.9 KB together |
| `public/favicon.svg` | Favicon: four board squares in the palette | Hand-written SVG | Claude (Fable 5.2), in this project | GPL-3.0-or-later (project) | none | 2026-11-12 | No tool or prompt beyond the project session |
| Handjet latin 600 (WOFF2, WOFF, bundled by Vite) | Display and numeral font | npm `@fontsource/handjet` 5.3.1 | The Handjet Project Authors | OFL-1.1 | Copyright in `THIRD-PARTY-NOTICES.md` | 2026-11-12 | The shared assets repo was not available, so the font comes from Fontsource |
| Overpass latin 400, 700 (WOFF2, WOFF, bundled by Vite) | Body font | npm `@fontsource/overpass` 5.3.0 | The Overpass Project Authors | OFL-1.1 | Copyright in `THIRD-PARTY-NOTICES.md` | 2026-11-12 | First-load fonts: 41.8 KB of WOFF2 (budget 150 KB) |

## Code, data and models

| Item | Kind (copied code, dataset, model, weights) | Exact version or commit | Source | Licence | Notice required | Approved by | Added |
|---|---|---|---|---|---|---|---|
| `src/lib/*.css` (base, palettes, fonts, styles, buttons, components) | copied code | The-Kupo-Nut 0.9.1 `style-library/lib/` | the kit snapshot | six7 Media's own | none | kit default (D-06) | 2026-11-12 |
