# Chess960

A two-player Chess960 (Fischer random) game for one screen. It deals one of the 960 legal starting positions at random; press **Shuffle** until both players like it, then **Start game**. No computer player, no accounts, no data.

- Full rules through [chessops](https://github.com/niklasf/chessops): Chess960 castling (move the king onto its rook), en passant, promotion, check, checkmate, stalemate and the draw rules.
- Undo, board flip, move list, keyboard play.
- `?position=518` in the address starts from a given position number (518 is standard chess).

## Develop

Needs Node 26.

```bash
npm ci
npm run dev        # http://127.0.0.1:5173
npm test           # unit tests
npm run build      # static site in dist/
python3 scripts/run_checks.py   # every check
```

## Licence

GNU General Public License, version 3 or later (`LICENSE`). Third-party works are listed in `THIRD-PARTY-NOTICES.md`.
