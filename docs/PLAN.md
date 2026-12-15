# Implementation plan

Status: executing

- **Date/time and scope:** 2026-11-12 (America/Chicago). A static, two-player Chess960 game; private GitHub repository; one public deployment.
- **References:** `docs/INITIAL-PROMPT.md`, `docs/BRIEF.md`, `docs/DESIGN.md`.
- **Stack and reuse (P-03):** plain HTML, CSS and ES modules, no build step, no runtime dependencies. Quality profile `static-site`.
  - Rules: no permissively licensed JavaScript library handles Chess960 castling. `chess.js` (BSD-2) has no Chess960 castling; `chessops` (GPL-3.0) and `kokopu` (LGPL-3.0) do, but are copyleft (P-12 asks first, and the kit default is MIT). **Choice, pending the owner:** a small own rules module (`src/rules.js`, MIT), proven with published perft counts. Alternative: `chessops` with the project licensed GPL-3.0.
  - Pieces: the cburnett SVG set (Colin M.L. Burnett; tri-licensed, used under BSD-3-Clause), self-hosted and logged in `docs/ASSETS.md`.
  - Look: the kit style library's `lib/` CSS for the chosen style.
- **First end-to-end slice:** start screen with a random legal position, Shuffle, Start game; legal play to checkmate on one device.
- **Milestones and checks:**
  1. `src/chess960.js` (position generator, numbering 0-959) and `src/rules.js`. Check: unit tests for all 960 positions (bishops on opposite colours, king between rooks) and perft counts for standard and Chess960 positions.
  2. UI: board, tap or click to move with legal-move hints, keyboard access, promotion dialog, status line, move list, new-game confirmation, optional board flip. Check: headless browser run of a full game, `design-review` at 320, 375, 768 and 1280 px.
  3. Repository: `git init`, private `six7media/chess960`, CI running `scripts/run_checks.py`.
  4. Deployment, on the owner's hosting decision below.
- **Resources:** static files well under 200 KB; no server-side code. One small file-server container, about 30 MB of memory.
- **Risks:** rule bugs in own code (met with perft).
- **Deployment:** a demo at `https://six7.pw/960/` (owner, 2026-12-14); see `docs/OPERATIONS.md`.
- **Production:** none planned.
- **When and where presented:** 2026-11-12.
- **Owner's go (P-02):** 2026-11-12, "Go" (private repository), with: hosting "Build first, decide later", style "Arcade Afterglow", rules "chessops (GPL-3.0)".
- **Material revisions (2026-11-12, from the owner's answers):** rules come from chessops, so the licence is GPL-3.0-or-later and the stack is Vite and TypeScript with the `web-frontend` quality profile, not a no-build static site. Milestones 1 to 3 are done (see `HANDOFF.md`); milestone 4, deployment, followed on 2026-12-14.
