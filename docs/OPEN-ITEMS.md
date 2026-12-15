# Open items

| ID | Action | Owner | State | Evidence / next step |
|---|---|---|---|---|
| webkit | Look at the game in Safari on an iPhone | Owner | open | CI runs the play and accessibility tests in WebKit; nobody has looked at it there |
| design-review | Run the `design-review` skill (zoom, screen reader, 375 and 768 px) | Agent | open | Automated checks run at 320 and 1280 px |
| visual-ci | Add hosted visual baselines, WebKit included, so `visual` can run in CI | Agent | open | Fonts render differently on the hosted runner |
| kit-scripts | The two scanner fixes in `scripts/` differ from the shared project template they came from; make them there too | Owner's OK | open | `run_checks.py` (no shell), `site_baseline.py` (http and https only) |
| kit-motion | The style library's reduced-motion rule (`transition-duration: 1ms` on every element, `src/lib/base.css`) makes inherited colours arrive one level at a time; on a busy device text stays black on a dark page. Fixed here in `src/app.css`; fix it in the library too | Owner's OK | open | WebKit under load: 6 of 161 page loads affected before, 0 of 1,218 after |
