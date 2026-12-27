# Verify and publish the combined app

Run the checkout's checks with the effective build settings. Restart after env
changes and avoid concurrent dev and production builds in the same output tree.

- Run `yarn check:public`, `yarn typecheck`, `yarn lint`, `yarn test:ui` and
  `yarn build`. Review dependency audit findings before release.
- For Spot run `yarn test:swap`, `yarn test:rpc-order`, `yarn test:balance-refresh`
  and `yarn test:submission-recovery`. Check /swap, advanced tabs, /orders,
  token selection and read-only quotes. Verify the HTML data-spot-partner and
  data-spot-platform match the launch partner and exact ID. Verify developer
  routes and debug overrides are disabled. Compare requested chain IDs against
  SPOT_CHAINS and verify actual RPC network identity without exposing URLs.
- For Perps run `node --experimental-transform-types --test scripts/test-perps-*.mjs scripts/test-referral-owner.mjs`.
  Check /trade/BTC, /portfolio and /explorer. Verify same-origin /api/v1
  forwarding, market data and registration status. Pending registration and failed
  checks must block activation. Respect the server's authorization decisions.
- With both enabled run `yarn test:routes` against the running app using TEST_ORIGIN
  for a custom port. With one enabled verify disabled links are absent and disabled
  routes redirect to /swap or /trade/BTC as appropriate. Check direct loads,
  mobile and desktop navigation, both color modes, exact builder footer and wallet
  chooser without signing. Verify no theme leaks when switching products.

## Hosting

Apply the [launch policy](launch-policy.md) and [hosting selection](../../hosting-selection/SKILL.md).
Use a Next.js host with server routes and rewrites. Avoid static exports, SPA
fallbacks and the bundled deployment script targeting the fixed Orbs project.
For Netlify also apply [framework requirements](netlify-requirements.md).
Verify the provider, team, project ID, plan, quotas, permissions and rollback
target. Respect free-only launches. Supply the same public configuration at
build and runtime for preview and production. Keep secrets in server settings.
Verify shared per-client protection for /api/rpc, /api/balances and
/api/transaction-receipt. Per-instance limits alone do not protect all instances.
If unavailable, report the exposure and resolve it before production.

Inspect the deployment manifest for private files. Verify the authorized draft,
then publish the reviewed build and settings when authorized. Repeat enabled
product checks at the stable URL in a fresh session. If an upload is uncertain,
inspect deployment history before retrying. Preserve rollback and follow required
provider logout. Do not infer trading activation from publication, fallback
configuration or a successful quote.
