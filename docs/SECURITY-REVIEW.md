# Threat model and security review

Review status: complete

- Reviewed: the release that first deploys to `https://six7.pw/960/`; Claude Code, 2026-12-14 (-06:00). First review.

## Triggers present

- [x] Internet-facing deployment, demos included (`internet-facing`)

None of the others: no accounts, personal data, uploads, payments, AI, API, background jobs or admin.

## System model

- **What it is:** static files served read-only by nginx in a container, behind the shared edge. All game logic runs in the visitor's browser and nothing is sent back.
- **Actors:** anonymous visitors only. **Third parties and secrets:** none.
- **Entry points:** `GET /960/*`, and the `?position=` query value, read in the browser.

## Threats and controls

| Entry point / asset | Threat | Control | Verified by | Status |
|---|---|---|---|---|
| `?position=` | Script injection | Parsed as a number from 0 to 959; `innerHTML` is not used | Search of `src/`, unit and browser tests | Met |
| Page content | Injected or third-party script | Content-Security-Policy allows only the site's own files | Built page; browser tests run under it | Met |
| Static server | Reading files outside the site | Only the built `dist/` is in the image; unknown paths give 404 | `/960/.git/config` and others return 404 | Met |
| Page | Framed by another site | `frame-ancestors 'none'` and `X-Frame-Options: DENY` | `site_baseline.py` on the live URL | Met |
| Container | Escape or privilege gain | Non-root user, no new privileges, rootless Podman, memory and process limits, loopback port | Container run locally with the same flags | Met |
| Build | Tampered dependency or action | Lockfile, images pinned by digest, actions pinned by commit | `Containerfile`, workflow | Met |
| Shared origin `six7.pw` | Another demo on the origin reads this one's data | It stores nothing: no cookies or storage | Search of `src/` | Met |

Not applicable: SSRF, redirects to outside, uploads, deserialization, sessions, CSRF, authorization, rate limits (static files).

## Findings

None open on 2026-12-14: `secret-scan`, `dependency-scan` and `sast` pass, and Trivy finds nothing in the container image.

- **Packages:** `eslint`, `typescript-eslint` and `@lhci/cli` updates cleared the last `glob` and `minimatch` advisories.
- **Container:** nginx from Alpine replaced the Caddy image, whose binary carried advisories with no fixed release. Packages are upgraded when the image is built, so rebuilding picks up new fixes.
- **Scripts:** `scripts/run_checks.py` no longer uses a shell. `scripts/site_baseline.py` refuses anything but `http` and `https`; the scanner can't see that check, so that one line carries a `nosemgrep` note.

## Re-review when

The game gains any data, network call or account, before any production release, or when the web server is replaced.
