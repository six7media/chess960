# Chess960

A static two-player Chess960 game for one screen: random legal start, Shuffle until Start, no computer player.

## Status

Intake: see `docs/INITIAL-PROMPT.md` (Intake status line). Current state and next step: `HANDOFF.md`. Open questions: `docs/OPEN-ITEMS.md`.

## Commands

Needs Node 26. All were run on 2026-12-14.

- Setup: `npm ci`, then once `npx playwright install chromium firefox` (WebKit runs in CI)
- Run locally (bind to `127.0.0.1`): `npm run dev` (port 5173), or `npm run build && npm run preview -- --host 127.0.0.1 --port 4173`
- Checks: `python3 scripts/run_checks.py` runs `quality.commands` from the manifest (the quality profile chosen at intake); `--only lint,test` for a subset
- Smoke test: `npx playwright test tests/play.spec.ts`
- Unit tests: `npm test`. Visual baselines: `npx playwright test tests/visual.spec.ts --update-snapshots`, only after an intended UI change
- Release evidence: `python3 scripts/check_release_evidence.py --commit "$(git rev-parse HEAD)"`
- Deployed-route probe: `python3 scripts/site_baseline.py --url <deployed url>` (web projects)
- Public-source release scan: `python3 scripts/release_scan.py` (before any public source release)

## Constraints

- Style: `design.style_id` in `project.manifest.json`; brief in `docs/DESIGN.md`. Read both before UI work.
- Protocol overrides for this project: `protocol_overrides` in `project.manifest.json`. Everything else follows the kit.
- Assets: every font, image, sound and generated file is logged in `docs/ASSETS.md`.
- Secrets: key names in `.env.example`; values only in the gitignored `.env`.

## Gotchas

- Licence is GPL-3.0-or-later, not the kit's MIT default, because of chessops. A public copy must offer its source (`docs/OPEN-ITEMS.md`, `source`).
- chessops writes castling as king-takes-own-rook; `Game.targetsFrom` in `src/game.ts` is the only place that maps clicks to moves.
- `src/lib/` is copied from the kit style library unchanged: don't edit it, override in `src/app.css`.
- A square is `aria-disabled` before Start, so Playwright needs `click({ force: true })` to test that it does nothing.
- `vite.config.ts` uses `base: './'` for local runs; the `Containerfile` builds with `/960/`, which must match the demo's registered name.
- This repository is public: no host names, private addresses or server notes in any file or commit. The earlier history is in the private `chess960-private`.

## Documents

`docs/BRIEF.md` (scope), `docs/PLAN.md` (milestones), `docs/DESIGN.md` (style and UI), `docs/ASSETS.md` (asset ledger), `docs/DECISIONS.md`, `docs/OPERATIONS.md` (runbook), `docs/SECURITY-REVIEW.md`, `docs/STATUS.md` (what is live), `docs/DATA-MAP.md` (data and processors), `docs/COMPONENTS.md` (UI inventory), `deploy/` (the container's web server). Kit 0.9.1; standards in `~/.config/the-kupo-nut/current/standards/`.
