---
name: whitelabel-sync
description: Port public Perpetual Hub frontend changes from projects/perpetual-hub into projects/whitelabel, the combined Spot and Perps Next.js app. Use for a local sync, parity review, or selected upstream fixes while preserving Spot and shared app behavior.
---

# Sync Perpetual Hub into whitelabel

Use the existing sibling checkouts under the user's projects directory (normally
`~/Documents/projects`). Treat `perpetual-hub` as read-only. Make changes only
in `whitelabel`. A sync applies changes locally. For a review or dry run, report
the proposed changes without editing. Commit, push or deploy only on request.

## Identify the changes

- Verify both roots, applicable instructions, branches, revisions and working
  trees. Read the target's `README.md`, `features/perps/changelog.md` and, for
  shared or Spot changes, `SWAP.md`. Preserve local edits, ignored configuration
  and branding. If the target lacks a first commit, Git diffs miss untracked
  files. Save private before-copies of affected files outside both trees and
  track additions so you can compare and recover your changes.
- Honor the requested feature, range or revision. Otherwise compare the local
  source checkout, including relevant uncommitted work, against the last
  verified full sync recorded in the target changelog. Inspect source history
  and diffs under `frontend/`, including new files, tests and dependencies.
  Distinguish local edits from committed changes. Use the source revision's
  actual contents for a pinned sync.
- If the baseline is missing or invalid, compare corresponding modules and
  public behavior directly. Use history and upstream tests to explain differences.
  Separate missing fixes, existing equivalents, intentional divergences and
  changes that require unavailable services. Never infer a baseline from a date
  or merge the repositories. Recheck the target before applying each fix so
  repeat runs leave equivalent behavior alone.

## Port the behavior

| Perpetual Hub | whitelabel |
| --- | --- |
| `frontend/src/{api,hooks,stores,lib,utils,types,context,i18n}` | Corresponding modules under `features/perps/` |
| Trading, portfolio and explorer pages and components | `features/perps/{pages,components}` and Next routes in `app/(perps)/` |
| App bootstrap, routing, header, footer and wallet | Adapt only relevant behavior through `features/perps/PerpsProvider.tsx`, `PerpsShell.tsx`, `app/layout.tsx` and `components/trading-shell.tsx` |
| Controls, styles and charts | Use `components/ui`, existing theme tokens and the target's `TradingChart` implementation |

Follow imports and callers across renamed or split modules. Port regression
cases into the target test setup. Keep Next client/server boundaries, navigation,
root-relative `@/` imports and Yarn lockfile conventions. Leave Vite entrypoints,
router setup, npm lockfiles and private dependencies upstream.

- Keep one wallet connection, separate product query caches, Perps authorization,
  persistent navigation, partner branding, product-specific palettes and both product flags. Preserve
  `app/(spot)/`, Swap, order history, pending order recovery and server-only RPC
  settings. The source supplies Perps changes. Shared fixes must work for both
  products. Avoid unrelated Spot SDK updates.
- Retain the `global` partner identity, shared `NEXT_DEX_ID` (case-sensitive
  Spot attribution and uppercase Perps referral),
  registration and terms gates, same-origin `/api/v1` REST forwarding and
  account polling. Preserve signed units, rounding and backend/TEE authority.
  Verify API assumptions against the public contract. Flag missing backend
  support before enabling dependent behavior.
- Exclude admin, private analytics, internal endpoints, proprietary chart assets,
  credentials, service code and intentionally omitted routes such as Rewards
  and Points. Keep existing environment files and deployment links intact.

## Verify in whitelabel

Use the target's Node 22.12+ and Yarn Classic setup. Install with
`yarn install --frozen-lockfile` when needed. For code changes run:

```sh
yarn check:public && yarn typecheck && yarn lint && yarn test:ui
node --experimental-transform-types --test scripts/test-perps-*.mjs scripts/test-referral-owner.mjs
yarn test:swap && yarn test:rpc-order && yarn test:balance-refresh && yarn test:submission-recovery
yarn build
```

Run `yarn test:routes` against the running app (set `TEST_ORIGIN` for a custom
port). Check affected flows on desktop and mobile, including navigation from
`/trade/ETH` to `/swap` and back. For shell or flag changes, check single-product
redirects too. Use read-only market data and isolated tests for signing or
order behavior. Avoid live transactions. Report any unverified financial parity.

Review the final diff including new files. For changes, update
`features/perps/changelog.md` with the source SHA, any local source edits,
scope, preserved invariants, checks and gaps. Label selective or incomplete
ports explicitly. Advance the full sync baseline only after accounting for
all eligible changes through that revision. Summarize applied and skipped
changes, blockers and verification. Leave a no-op sync clean.
