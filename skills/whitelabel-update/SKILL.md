---
name: whitelabel-update
description: Update an existing customized whitelabel DEX from the public Orbs whitelabel template, preserving Spot and Perps settings and optionally redeploying to the same URL.
---

# Update a partner site

1. Read the [launch policy](../whitelabel-launch/references/launch-policy.md),
   checkout instructions, README, SWAP.md and private DEPLOYMENT.md. Confirm
   the customized Next.js checkout, remotes, branch, status and last integrated
   template revision. For feature enablement alone use [add-spot](../add-spot/SKILL.md)
   or [add-perps](../add-perps/SKILL.md). A standalone site needs a separate
   migration. Never merge private perpetual-hub code into a partner checkout.
2. Follow the [backup and record procedure](../whitelabel-launch/references/deployment-record.md).
   Preserve tracked, untracked and ignored work. Verify the [official whitelabel upstream](https://github.com/orbs-network/whitelabel-frontend) and fetch its requested revision or default branch. Review changes
   since the recorded baseline, including dependencies, env migrations and route
   behavior. If already current, report that and skip unnecessary deployment.
3. Integrate reversibly on the existing branch. Use a temporary worktree if useful.
   Resolve routine conflicts preserving local intent. Avoid resets, forced pushes,
   implicit commits and accidental inclusion of private files. Record unresolved
   conflicts and leave the previous deployment intact if blocked.
4. Preserve NEXT_DEX_ID spelling, APP_ID, both product flags, partner settings,
   pending orders, referral checks, branding, shared and product palettes, wallet
   origins, RPCs and provider links. For legacy combined builds migrate NEXT_PLATFORM
   and NEXT_PUBLIC_DEX_ID only after confirming the original Spot spelling and
   matching uppercase Perps registration. Resolve conflicts before changing IDs.
5. Reinstall with `yarn install --frozen-lockfile` when needed. Follow
   [verification and hosting](../whitelabel-launch/references/verification.md).
   Deploy only when requested to the verified existing project and stable URL.
   Keep the provider, DNS and account unchanged. Update the record with actual
   integrated and live revisions, checks, deployment ID, rollback and gaps.
   Report local and live status separately.
