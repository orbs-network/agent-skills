---
name: whitelabel-add-product
description: Add Spot to a Perps app or enable Perps on a Spot DEX in the existing Orbs whitelabel Vite checkout. Preserve both registrations and the existing URL. Use for adding the second product, previewing it or completing its rollout.
---

# Enable the other product in the trading app

## Identify the existing site

Reuse discovery from the current launch. Otherwise [check what is deployed](../whitelabel-launch/references/workspace-setup.md).
During discovery run the read-only [ID lookup](scripts/find-app.mjs) as described there before asking for a folder.
If nothing is live, reuse the local preview. Only if there is no project either,
[launch one app](../whitelabel-launch/SKILL.md) with the requested products.
Read the [launch policy](../whitelabel-launch/references/launch-policy.md).
Locate the partner's customized checkout from the request and private DEPLOYMENT.md.
Confirm the target if ambiguous. Reuse the same checkout, wallet, hosting project and
URL. Keep API integrations in their existing app.

Before checking template capabilities or enabling a product, [sync the official
template](../whitelabel-update/SKILL.md#sync-the-template-once-per-request)
unless already checked in this request. Include local previews and projects
with both products enabled. Preserve the pre-update backup.

Read the checkout instructions, README.md, SWAP.md and .env.example. Check
both app route groups, lib/products.ts and scripts/public-env.ts for independent
IDs. A standalone app needs migration. If the template lacks these settings,
report the gap and leave the unsupported addition pending. Never scaffold another trading app.

Inspect effective flags and IDs in local, shell, mode-specific and hosted build
settings. Both flags default on. Compare the preview and live site separately.
Use the requested product and actual configuration to choose the change.

| Existing app | Requested addition | Keep unchanged |
| --- | --- | --- |
| Spot only | Set `VITE_ENABLE_PERPS=true` | Exact Spot ID, partner, fees and order history |
| Perps only | Set `VITE_ENABLE_SPOT=true` | Perps referral, lane, authorization and session behavior |
| Both enabled | Verify both IDs, routes and deployment status | Skip repeated setup and unnecessary publication. Offer theme revisions in the preview |

## Configure the addition

If not already backed up for this change, [back up the site](../whitelabel-launch/references/deployment-record.md).
Follow [full preview and theme review](../whitelabel-theme/SKILL.md) even when
both products are already enabled. Show the working app first. Offer edits to
Spot, Perps or both. Preserve existing colors unless changes are requested.
Keep the existing product, shared branding, APP_ID, builder, wallet, RPC settings
and pending orders intact. Use ignored local settings. Ensure both flags resolve
to true. Keep developer tools and brand preview off for a partner build.

- **Adding Spot** — Set `VITE_SPOT_PARTNER=launch` for Portal Spot and
  `VITE_SPOT_DEX_ID` to the exact supplied platform ID including case and suffix.
  A nonempty ID selects Launch. Preserve direct integrations separately.
- **Adding Perps** — Set `VITE_PERPS_DEX_ID` to the supplied referral. The app
  uppercases it and requires `^[A-Z0-9_-]{1,30}$`. Use the global backend lane
  for Portal Perps. Preserve referral checks, cancellation and reduce-only exits.
  Verify legacy dedicated routing separately.

Resolve ID conflicts before editing. Never infer either ID from APP_ID or the
other product. Follow the checkout's migration map for legacy settings. Use the supplied
ID for the new product in all builds, even when provisional. Do not ask whether
it was submitted or saved. If no ID was supplied for the addition, explicitly
blank only its new ID to prevent legacy fallback and keep the preview local.

## Verify and hand off

Restart the app after changes and follow [verification](../whitelabel-launch/references/verification.md).
Check navigation both ways, including /swap, /trade/BTC and /trade/portfolio.
Click **Activity** in the Swap panel to check the orders modal.
When adding Perps, tell the owner that / now opens /trade/BTC. Use read-only
checks. Report Spot fee approval separately from Perps registration and origin access.

For an authorized live change follow [same-site redeployment](../whitelabel-launch/references/redeploy.md).
Honor preview-only and approval requirements. Keep hosted settings untouched during
local previews. Record the verified state of each product and any remaining steps.
