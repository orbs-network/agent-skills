---
name: add-perps
description: Enable Perps trading, portfolio and explorer on an existing whitelabel Spot DEX and redeploy the existing site at the same URL. Use when the combined Next.js app already contains Perps.
---

# Add Perps to an existing DEX

Locate the existing whitelabel checkout using the request and deployment record.
Verify `lib/products.ts`, `features/perps/config/partners/environment.ts` and
`app/(perps)/`. If the checkout lacks the feature, report the version mismatch.
Enable the product through configuration alone. Preserve `NEXT_PARTNER`,
stable `APP_ID`, branding, wallet and RPC configuration.

Before editing, ask “Should Perps use the existing theme, or would you like a
different theme just for Perps?” Wait for the answer unless already supplied.
Follow [product theme choices](../whitelabel-theme/SKILL.md). For a custom
palette edit only `lib/partners/perps-theme.ts` among the theme files. Keep
the existing product unchanged and check both modes after switching back.

Set `NEXT_PUBLIC_ENABLE_PERPS=true` in the effective local environment. Check for
shell and higher-priority overrides. Edit only the relevant keys in the existing
ignored env file or use ignored `.env.local`. Both products default on. Leave
`NEXT_PUBLIC_ENABLE_SPOT` unchanged.

Use one public `NEXT_DEX_ID` for both products. Reuse the existing value exactly,
including case and suffix. For a Portal launch without one, use the verified
submitted DEX ID. Never substitute `APP_ID`. When migrating legacy settings,
preserve the exact `NEXT_PLATFORM` spelling and verify that its uppercase form
matches the registered `NEXT_PUBLIC_DEX_ID` if present. Replace the old keys
with `NEXT_DEX_ID` once verified. Resolve missing launch IDs or conflicting values
before editing. Spot uses the original case for order history. Perps uppercases
the ID and requires `^[A-Z0-9_-]{1,30}$`. Keep secrets out of public settings.

Preserve the global backend identity. Leave the ID blank for an intentionally
unconfigured reference app.

Restart the dev server or rebuild with `yarn build` and run the app. Check the
Perps menu, `/trade/BTC`, `/portfolio`, `/explorer` and navigation back to `/swap`
and `/orders`. With Perps enabled, `/` now opens `/trade/BTC`. Report this change
and any pending registration or trading authorization separately from UI availability.
Use read-only checks without signing or trading.

## Rebuild and redeploy

Adding this product to a deployed app includes [same-site redeployment](../whitelabel-launch/references/redeploy.md).
Complete it after verification unless the user limits the request to local work
or preview. Verify both products on the stable URL before reporting success.
