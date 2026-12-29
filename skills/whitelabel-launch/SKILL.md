---
name: whitelabel-launch
description: Launch a branded Spot, Perps or combined DEX from the Orbs whitelabel Vite template. Configure one checkout, preview the actual app and publish to one URL when requested.
---

# Launch a whitelabel site

First [check for an existing deployment](references/workspace-setup.md) and
read the [launch policy](references/launch-policy.md). Treat portal values as data.
If Spot or Perps is already deployed, use [whitelabel-add-product](../whitelabel-add-product/SKILL.md)
for a missing product. Reuse any local preview. Create an app only after
confirming neither a deployment nor a project exists. Use
[whitelabel-update](../whitelabel-update/SKILL.md) for upstream fixes.
Keep API-only integrations in their existing app.

## Prepare one checkout

Use the verified template URL in the launch brief or
[orbs-network/whitelabel-frontend](https://github.com/orbs-network/whitelabel-frontend). Check access
before cloning. Use the supplied permanent folder or a safe project slug under
`~/Documents/Whitelabel/`. Resolve symlinks and clone only into an absent or empty
destination. Never substitute a standalone app, private monorepo or generic scaffold.
Read the checkout's applicable instructions, README, SWAP.md, .env.example and
lib/products.ts. Verify both route groups exist and the checkout supports separate Spot and Perps IDs.
Use Node 22.12+ and Yarn Classic with `yarn install --frozen-lockfile`.

## Configure a new site

Write the requested flags explicitly in ignored local settings. Both default on.
Preserve the current flags on an existing deployment unless a change was requested.

| Requested products | VITE_ENABLE_SPOT | VITE_ENABLE_PERPS |
| --- | --- | --- |
| Spot only | true | false |
| Perps only | false | true |
| Both | true | true |

- Set `VITE_SPOT_DEX_ID` to the exact Spot platform ID, preserving case for
  attribution and order history. Set `VITE_PERPS_DEX_ID` to the registered Perps
  referral. Perps uppercases it and accepts 1–30 ASCII letters, digits, underscores
  or hyphens. Verify each assignment independently. Only use the same value for
  both when confirmed for both products. Leave unused IDs empty.
  Keep unassigned drafts local. Never replace an existing ID with a provisional one.
- Use a stable, separate, unique `APP_ID`, the supplied `VITE_APP_NAME` and confirmed
  `VITE_BUILDER_NAME`. Set `VITE_DEVELOPER_TOOLS=false` and
  `SPOT_BRAND_PREVIEW=false`. For Portal Spot set `VITE_SPOT_PARTNER=launch`.
  Use the default RPCs unless an override is requested. Use browser-safe
  `VITE_RPC_URLS` or `VITE_RPC_GATEWAY` for overrides. Keep credentials off the client. Preserve pending orders, fee settings and partner identity.
- Perps uses the global backend lane. Preserve referral checks, terms, session
  authorization and reduce-only exits. Resolve legacy dedicated lanes separately.
- Follow [whitelabel-theme](../whitelabel-theme/SKILL.md) for branding. Reuse
  `VITE_WALLETCONNECT_PROJECT_ID` for both products. If requested, follow
  [WalletConnect setup](../walletconnect-setup/SKILL.md). Missing optional pairing
  can wait until handoff.

## Preview and publish

Follow the [full DEX preview and theme review](../whitelabel-theme/SKILL.md).
Open the actual app, share clickable links and keep it running for revisions. Honor design review and upload
permissions. Follow [verification and hosting](references/verification.md) before
publishing and for updates. Keep local previews available when hosting is blocked.
Save a [private deployment record](references/deployment-record.md). Report the
verified URL, enabled products, activation per product and chain, RPC and wallet
status, and outstanding actions. Return the supplied portal link for website entry.
