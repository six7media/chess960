# Initial project prompt

Intake status: complete

Two tiers. The owner answers **Must answer**; the agent fills in what the first prompt already said and asks only for the gaps, in one grouped message. **Defaults** come pre-filled from the kit: change any line, or say "defaults are fine". Status values: `not started`, `in progress`, `complete`, `skipped`. The agent sets `complete` once every must-answer line has an answer and the plan has been presented, and `skipped` only when the owner says "skip intake". Until then, the session hooks ask for the intake on every prompt.

## Must answer

- Goal and the primary user task:
- Who it's for, and on which devices:
- Name, short description and slug:
- Style from the library (the agent shows 2–3 shortlisted styles first; pick one, mix them, or ask for a new one):
- What the first release does, what it leaves out, and how we'll know it works:
- Data it collects, sign-in and roles, and integrations:
- Where it runs first: local only, or the demo host:
- Product block:
  - Accounts: guest-first, asked for at the end of onboarding when needed (default), or required up front:
  - Onboarding: a first-run flow and a short how-to (default yes for apps):
  - Analytics: the shared cookieless service (default on for user-facing apps), or off:
  - Emails it may send: none (default), or transactional and welcome emails to people who signed up:
  - Updates: how new versions reach users (versioning, a visible changelog, migrations and rollback):
  - Public content site, so the search checks run (`web.public_content`): yes or no (default no):

## Defaults

- Repository: private `six7media/<slug>` (P-04); MIT source at a production release (P-08).
- Naming: `<slug>` for the package, service, container, network and volume.
- Hosting: subpath `/<slug>/` on the demo host; first deploy to each target asks (P-05); production only after the owner says yes (P-07).
- Brand: the chosen style's palette and fonts; burnt orange and seafoam without a style.
- Light and dark: follow the system; a user choice overrides it.
- Motion: the style's motion, still under reduced motion, pausable.
- Accessibility: WCAG 2.2 AA, 320 px reflow, keyboard and screen reader.
- Language and locale: en-US, America/Chicago times, USD.
- Foundation: an open-source comparison before building (P-03).
- Dependencies: permissive licences are free; copyleft, paid or unclear ones ask first (P-12).
- Budgets: from the style note; 2 build workers.
- Plan: presented, and building waits for the owner's go (P-02).
- Jurisdictions for privacy and consumer law: United States.
- Protocol overrides: none. Name any row to tighten, or to loosen with the owner's OK.

## Answers and changes

Recorded 2026-11-12 from the owner's first prompt and the four intake answers.

- **Goal and primary task:** a simple Chess960 game for two people. No AI or computer player. The game deals a random legal Chess960 starting position; a shuffle button deals another until the players start.
- **Who and devices:** two people sharing one screen (pass-and-play), phone to desktop. No play between two separate devices.
- **Name, description, slug:** Chess960 · "Two-player Chess960 with a shuffled start" · `chess960`.
- **Style:** Arcade Afterglow, unchanged (owner's pick from `docs/style-samples/`; also shown: Specimen Cabinet, Darkroom).
- **First release:** shuffle and start, full legal move rules (Chess960 castling, en passant, promotion), check, checkmate, stalemate and the draw rules, move list, undo, board flip, new game. Leaves out: AI, online play, clocks, accounts, saved games.
- **Data, sign-in, integrations:** none.
- **Where it runs first:** decided after the build: `https://six7.pw/960/` (2026-12-14).
- **Product block:** accounts none · onboarding one how-to line · analytics off · emails none · updates by redeploy, version in the footer · public content site no.
- **Changed defaults:** licence GPL-3.0-or-later instead of MIT (the owner chose chessops as the rules engine); style is dark only. Repository private at first, public since 2026-12-14.
- **Owner's go (P-02):** "Go", 2026-11-12.
