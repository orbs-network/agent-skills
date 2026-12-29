# Verify and publish the combined app

Run the checkout's checks with the effective build settings. Restart after env
changes and avoid concurrent dev and production builds in the same output tree.

- Run `yarn check:public`, `yarn typecheck`, `yarn lint`, `yarn test` and
  `yarn build`. Review dependency audit findings before release.
- For Spot click **Activity** in the Swap panel. Verify the orders modal opens,
  shows activity filters or the wallet prompt, and closes back to /swap. Check advanced tabs,
  token selection and read-only quotes. Verify the HTML data-spot-partner and
  data-spot-platform match the launch partner and exact ID. Verify developer
  routes and debug overrides are disabled. Check Portal fee approval separately at
  `https://agents-sink.orbs.network/platforms/{exact Spot Dex ID}` after submission.
  A failed lookup means unknown. Spot trading can precede fee approval.
  Compare requested chain IDs against
  SPOT_CHAINS and verify actual RPC network identity without exposing URLs.
- For Perps verify the registered referral separately. Check /trade/BTC and
  /trade/portfolio. Run `yarn check:perps-origin <origin>` for each deployment origin. Verify the local development proxy and direct production REST
  and WebSocket access, market data and registration status. Pending registration and failed
  checks must block activation. Respect the server's authorization decisions.
- With both enabled run `yarn test:routes` against the running app using TEST_ORIGIN
  for a custom port. With one enabled verify disabled links are absent and disabled
  routes redirect to /swap or /trade/BTC as appropriate. Check direct loads,
  mobile and desktop navigation, both color modes, exact builder footer and wallet
  chooser without signing. Verify no theme leaks when switching products.

## Hosting

Apply the [launch policy](launch-policy.md) and [hosting selection](../../hosting-selection/SKILL.md).
For Vite checkouts, publish `dist/` with a fallback to `/index.html` for client
routes. Confirm public build variables in preview and production. Keep RPC
credentials at the external gateway and verify rate limits there when used.
For older checkouts follow the hosting instructions for their installed version.
For Netlify also apply [framework requirements](netlify-requirements.md).
Verify provider, team, project ID, plan, quotas, permissions and rollback
target. Respect free-only launches.

Inspect the deployment manifest for private files. Verify the authorized draft,
then publish the reviewed build and settings when authorized. Repeat enabled
product checks at the stable URL in a fresh session. If an upload is uncertain,
inspect deployment history before retrying. Preserve rollback and follow required
provider logout. Do not infer trading activation from publication, fallback
configuration or a successful quote.
