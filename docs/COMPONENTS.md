# Component inventory

| Component | Recipe or source | States | Semantics and keyboard | Tokens used | Responsive rule | Owner |
|---|---|---|---|---|---|---|
| Skip link | `skip-link` (`kn-skip`) | focus-visible | `<a>` to `#board`; first in tab order | focus, surface, text | always | kit |
| Header | `header-menu` (`kn-header`, `kn-brand`), no menu | static | `<header>` with the `<h1>` | surface, text, border, primary (glow) | wraps | kit |
| Board | `src/board.ts`, `.board`, `.sq` | not playable (setup), selected, target (move, capture, castle), last move, check, focus | `role="group"` of 64 buttons; roving tab stop; arrows, Enter, Space | border, radius-panel; fixed `--sq-*` colours (see DECISIONS) | square, fits width or viewport height; coordinates hidden under 22rem | project |
| Panel | `.panel` | setup, play | `<section>` with heading | surface, border, radius-panel, space | stacks under the board below 54rem | project |
| Primary button | `btn-signal` | hover, active, focus | `<button>` | primary, on-primary | wraps | kit |
| Secondary button | `kn-ghost` | hover, focus, disabled, pressed (Flip board) | `<button>`, `aria-pressed` on the toggle | border, text | wraps | kit |
| Status line | `.status` | to move, check, checkmate, draw | `role="status"` | text | | project |
| Move list | `.moves` | empty ("No moves yet"), filled, scrolling | `<ol>`, focusable when it scrolls | muted, text | max height 14rem | project |
| New-game dialog | `confirm-dialog` (`kn-dialog`) | open, closed | native `<dialog>`; names the game and its move count; Escape cancels | surface, border, shadow-2 | max width 28rem | kit |
| Promotion dialog | `kn-dialog` + `.promotion-choices` | open, closed | native `<dialog>`; four named buttons; Escape cancels the move | surface, border; fixed `--sq-light` | 4 columns | project |
| 404 page | `not-found` (`kn-404`) | static | heading, link back | muted, text | | kit |
| Site footer | `tools/site-footer.ts` from `footer.json`, `.site-footer-standard` | static | inside `<footer>`; links | muted, step--1 | wraps, centred | project |
