# Deploy files

`nginx.conf` runs inside the container built by the root `Containerfile` and serves the static site under its base path (`/960/`), with `/960/healthz` and the 404 page. `lindblum.yml` at the root is read by the demo deployer, which owns everything outside the container: port, route, TLS, security headers and `noindex`. See `docs/OPERATIONS.md`.

The base path is set in two places that must agree: `BASE_PATH` in the `Containerfile` (built into the pages) and the demo's registered name.
