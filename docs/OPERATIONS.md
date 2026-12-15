# Operations runbook

Demo at `https://six7.pw/960/`, on the demo server through Lindblum's demo deployer. No production destination.

- **Deploy:** push to `main`. The deployer looks every two minutes, waits for the GitHub Actions job `checks` to pass on that exact commit, builds the `Containerfile`, restarts the container and probes `/960/healthz`.
- **First registration (done once, from the Lindblum repository):** `tools/lindblum demo add 960 --repo six7media/chess960 --checks checks`
- **Rollback:** automatic when the build or probe fails. To undo a bad release that starts, `git revert` it and push.
- **Remove:** `tools/lindblum demo remove 960` (ask the owner first).
- **Configuration:** `PORT` and `LINDBLUM_BASE_PATH`, both set by Lindblum. No secrets, no data volume, so nothing to back up or migrate.
- **Local copy of the container:** `podman build -t chess960 .`, then `podman run --rm -p 127.0.0.1:8080:8080 chess960` and open `http://127.0.0.1:8080/960/`.
- **Checks on a deployment:** `BASE_URL=https://six7.pw/960/ npx playwright test tests/play.spec.ts`, and `python3 scripts/site_baseline.py --url https://six7.pw/960/ --demo`.
- **Logs:** Caddy's start-up and error lines only, in the container's journal. The site keeps no access log.
- **Source:** the public repository `six7media/chess960`, linked in the footer (GPL-3.0-or-later).
