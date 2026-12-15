# Design brief

- **Audience and task:** two players at one screen, phone to desktop; the board is the page.
- **Style:** `arcade-afterglow` from the kit style library, palette `lime-raspberry-ink`, fonts `modular` (Handjet, Overpass), buttons `signal`. No swaps. Owner's pick, 2026-11-12 (`docs/style-samples/`).
- **Layout:** header, then the board and one side panel. One column under 54rem, two above. The board is as wide as the column or as tall as the viewport allows, whichever is smaller.
- **Components:** skip link, header (no menu: one page), confirmation dialog (new game), promotion dialog, 404 page. Loading, form states and a separate empty state do not apply. No optional components. See `docs/COMPONENTS.md`.
- **States:** setup (board shown, not playable), playing, check, game over; move list empty or filled; selected piece and its targets (dot: move, ring: capture, dashed ring: castle); last move.
- **Motion:** the title flickers on once (two dips in 0.9 s, under 3 flashes a second), still under reduced motion. Pieces do not animate. Nothing loops, so no pause control is needed.
- **Typography and imagery:** Handjet for headings and numerals, Overpass for text; cburnett pieces. Rights in `docs/ASSETS.md`.
- **Light and dark:** dark only; the style's palette has one scheme (`docs/DECISIONS.md`).
- **Keyboard and focus:** the board is one tab stop; arrow keys move between squares, Enter or Space selects. Each square is a button named like "e2, white pawn, move here". Dialogs are native `<dialog>` and return focus. Focus on the board is a black and white double ring, visible on both square colours.
- **Target sizes:** board squares are 38 px at a 320 px viewport, above the 24 px AA minimum and under the kit's 44 px comfort target; all other controls are 44 px or more.
- **Cursor effects:** none.
- **Support:** as in the manifest (`design.support`).
- **Languages:** en-US only.
- **Performance budget:** the manifest's defaults; shipped JavaScript is 34 KB (11 KB gzipped).
- **Content review:** all copy is in `index.html` and `404.html`; no factual claims beyond the rules of chess.
- **Rendered review:** `python3 scripts/run_checks.py --only accessibility,visual,e2e`; results in `HANDOFF.md`.
