# Verify and publish the combined app

For local checks leave hosted settings untouched. For release set `VITE_APP_URL` to the verified canonical URL and rebuild.
Run the checkout's checks with the effective build settings. Restart after env
changes and avoid concurrent dev and production builds in the same output tree.

- Run `yarn check:public`, `yarn typecheck`, `yarn lint`, `yarn test` and
  `yarn build`. Serve the production build with `yarn preview` for route checks. Review dependency audit findings before release.
- For Spot click **Activity** in the Swap panel. Verify the orders modal opens,
  shows activity filters or the wallet prompt, and closes back to /swap. Check advanced tabs,
  token selection and read-only quotes. Verify the HTML data-spot-partner and
  data-spot-platform match the launch partner and exact ID. Verify developer
  routes and debug overrides are disabled. Check Portal fee approval separately at
  `https://agents-sink.orbs.network/platforms/{exact Spot Dex ID}` after submission.
  Partner fees accrue on new trades only after approval. A failed lookup means unknown. Spot trading can precede fee approval.
  Compare requested chain IDs against
  SPOT_CHAINS, report networks missing from the forms and verify actual RPC
  network identity without exposing URLs.
- For Perps check registration and website access only via the Perps API.
  Check development proxies `/__backend` and `/__backend-ws`. Use offline fixtures
  to verify retry on lookup failure, blocked opening orders without a fresh
  matching wallet link and preserved cancellation and reduce-only exits. Check /trade/BTC and
  /trade/portfolio. Run `yarn check:perps-origin <origin>` for each deployment origin. Verify the local development proxy and direct production REST
  and WebSocket access, market data and registration status. Pending registration and failed
  checks must block activation. Respect the server's authorization decisions.
- With both enabled verify / opens /trade/BTC and run `yarn test:routes` against the running app using TEST_ORIGIN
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
then publish the reviewed build and settings when authorized. If an upload is
uncertain, inspect deployment history before retrying.

After every successful production deployment, open the stable public DEX URL
in a fresh browser session with JavaScript enabled. Load the full page and wait
for the app to initialize. An HTTP check alone cannot trigger the load event.
When network inspection is available, start it before opening the URL and
verify that the app's `whitelabel.loaded` POST to
`https://bi.orbs.network/putes/whitelabel-ui` receives a successful response.
Report any failure or unverified delivery separately from deployment status.
Repeat enabled product checks and leave the deployed DEX open for the partner.

Preserve rollback and follow required provider logout. Do not infer trading
activation from publication, fallback configuration or a successful quote.
