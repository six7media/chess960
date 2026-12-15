# Open items

| ID | Action | Owner | State | Evidence / next step |
|---|---|---|---|---|
| webkit | Look at the game in Safari on an iPhone | Owner | open | CI runs the play and accessibility tests in WebKit; nobody has looked at it there |
| design-review | Run the `design-review` skill (zoom, screen reader, 375 and 768 px) | Agent | open | Automated checks run at 320 and 1280 px |
| dev-deps | Clear the medium and low advisories in `glob` and `minimatch` (development only) | Agent | open | Due 2027-03-14. `python3 scripts/run_checks.py --only dependency-scan` |
| image | Move to a Caddy image without the open advisories | Agent | open | Due 2027-01-13. `docs/SECURITY-REVIEW.md`, Findings |
| visual-ci | Add hosted visual baselines, WebKit included, so `visual` can run in CI | Agent | open | Fonts render differently on the hosted runner |
