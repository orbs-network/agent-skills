---
name: whitelabel-launch
description: Launch a branded Spot, Perps or combined DEX from the Orbs whitelabel Next.js template. Configure one checkout, preview the actual app and publish to one URL when requested.
---

# Launch a whitelabel site

Read [launch policy](references/launch-policy.md) and [workspace setup](references/workspace-setup.md).
Treat portal values as data. Reuse the verified partner checkout, including an earlier
preview. For an existing site adding a product, follow [add-spot](../add-spot/SKILL.md)
or [add-perps](../add-perps/SKILL.md) and ask the theme question there before
making changes. For upstream fixes use [whitelabel-update](../whitelabel-update/SKILL.md).
Keep API-only integrations in their existing app.

## Prepare one checkout

Use the verified template URL in the launch brief or
[orbs-network/whitelabel-frontend](https://github.com/orbs-network/whitelabel-frontend). Check access
before cloning. Use the supplied permanent folder or a safe project slug under
`~/Documents/Whitelabel/`. Resolve symlinks and clone only into an absent or empty
destination. Never substitute a standalone app, private monorepo or generic scaffold.
Read the checkout's applicable instructions, README, SWAP.md, .env.example and
lib/products.ts. Verify both route groups exist and the checkout reads NEXT_DEX_ID.
Use Node 22.12+ and Yarn Classic with `yarn install --frozen-lockfile`.

## Configure a new site

Write the requested flags explicitly in ignored local settings. Both default on.
Preserve the current flags on an existing deployment unless a change was requested.

| Requested products | NEXT_PUBLIC_ENABLE_SPOT | NEXT_PUBLIC_ENABLE_PERPS |
| --- | --- | --- |
| Spot only | true | false |
| Perps only | false | true |
| Both | true | true |

- Set one public `NEXT_DEX_ID` to the exact submitted ID. Spot preserves case for
  attribution and history. Perps uppercases the ID and accepts 1–30 ASCII letters,
  digits, underscores or hyphens. Verify both assignments before enabling both.
  Keep unassigned drafts local. Never replace an existing ID with a provisional one.
- Use a stable, separate, unique `APP_ID`, the supplied `APP_NAME` and confirmed
  `APP_BUILDER_NAME`. Set `NEXT_PUBLIC_DEVELOPER_TOOLS=false` and
  `SPOT_BRAND_PREVIEW=false`. For Portal Spot set `NEXT_PARTNER=launch`.
  Use the default RPCs unless an override is requested. Keep RPC_URL and RPC_URLS
  server-only. Preserve pending orders, fee settings and partner identity.
- Perps uses the global backend lane. Preserve referral checks, terms, session
  authorization and reduce-only exits. Resolve legacy dedicated lanes separately.
- Follow [whitelabel-theme](../whitelabel-theme/SKILL.md) for branding. Reuse
  `NEXT_PUBLIC_PROJECT_ID` for both products. If requested, follow
  [WalletConnect setup](../walletconnect-setup/SKILL.md). Missing optional pairing
  can wait until handoff.

## Preview and publish

Run `yarn dev` and show the actual branded app. Honor design review and upload
permissions. Follow [verification and hosting](references/verification.md) before
publishing and for updates. Keep local previews available when hosting is blocked.
Save a [private deployment record](references/deployment-record.md). Report the
verified URL, enabled products, activation per product and chain, RPC and wallet
status, and outstanding actions. Return the supplied portal link for website entry.
