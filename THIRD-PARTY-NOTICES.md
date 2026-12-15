# Third-party software and assets

Chess960 is free software under the GNU General Public License, version 3 or later (`LICENSE`).
It ships these third-party works:

| Component/asset | Exact version/source | License | Required notices/obligations | How satisfied |
|---|---|---|---|---|
| chessops (chess rules) | 0.15.1, npm; https://github.com/niklasf/chessops | GPL-3.0-or-later | Copyleft: the whole program is GPL; source offered with any public copy | Project licensed GPL-3.0-or-later; `LICENSE` shipped as `LICENSE.txt`; source offer tracked in `docs/OPEN-ITEMS.md` (`source`) |
| @badrap/result (used by chessops) | 0.3.1, npm | MIT | Copyright notice | This file |
| cburnett chess pieces | lichess-org/lila `public/piece/cburnett` at commit 8f16c305d51d | GPL-2.0-or-later (author: Colin M.L. Burnett) | Attribution, same licence family | This file; shipped as `NOTICES.txt` |
| Handjet font | @fontsource/handjet 5.3.1 (latin, weight 600) | OFL-1.1 | Licence and copyright with the font | This file; copyright The Handjet Project Authors |
| Overpass font | @fontsource/overpass 5.3.0 (latin, weights 400 and 700) | OFL-1.1 | Licence and copyright with the font | This file; copyright The Overpass Project Authors |
| The-Kupo-Nut style library CSS (`src/lib/`) | kit 0.9.1 | six7 Media's own work | none | n/a |

Build and test tools (Vite, TypeScript, ESLint, Vitest, Playwright, axe-core, Lighthouse CI) are not shipped.
The SBOM check (`python3 scripts/run_checks.py --only sbom`) lists every dependency.
