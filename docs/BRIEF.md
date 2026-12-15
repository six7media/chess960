# Project brief

- **Problem and current alternative:** two people want a quick game of Chess960 on one device, without accounts, a computer opponent or an online service.
- **Users and main task:** two players sharing a screen; shuffle a starting position, start, play.
- **First useful milestone:** shuffle, start and legal play to checkmate on one device. Built.
- **Features:** random legal Chess960 start (all 960), Shuffle until Start, full rules (Chess960 castling, en passant, promotion), check, checkmate, stalemate, draw rules, move list, undo, board flip, new game. **Out of scope:** computer player, online play, clocks, accounts, saved games.
- **Devices and access:** phones to desktops, 320 px and up; touch, mouse and keyboard; WCAG 2.2 AA.
- **Stack (ST-1):** Vite and TypeScript, no framework; rules from chessops; look from the kit style library. See `docs/DECISIONS.md`.
- **Data and privacy:** none collected, stored or sent. No cookies, no storage, no third-party requests.
- **Accounts:** none. **Onboarding:** one how-to line. **Analytics:** off. **Emails:** none.
- **Updates:** redeploy the static files; the footer shows the version.
- **Deployment:** static files, about 150 KB. Target not chosen (OPEN-ITEMS `host`).
- **Acceptance:** unit tests (position generator, game rules wrapper) and browser tests (shuffle, checkmate, castling, promotion, keyboard, new game) pass; see `CLAUDE.md` for the commands.
- **Missing decisions:** deployment target, and how the source is offered with a public copy.
