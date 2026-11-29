---
name: spot-dex-sync
description: Sync upstream Orbs Spot app fixes into an existing partner DEX checkout and redeploy its existing site. Use for updating or refreshing a previously deployed Spot UI, not a new launch or SDK integration.
---

# Sync and redeploy a Spot DEX

A request to sync and redeploy authorizes fetching the official upstream fixes and updating the identified existing site, within the user's stated cost and permission limits. It does not authorize Git pushes, a new site, paid changes, transactions, messages or unrelated customization. If the user requests only a sync or local review, stop before deployment. Use the existing partner checkout and deployment, not a fresh generic site.

## Identify and sync

1. Inspect the current project, applicable repository instructions, Git status, remotes, branch and `DEPLOYMENT.md` if present. Confirm this is the intended customized `orbs-network/orbs-spot` checkout and identify the existing hosting account, site ID and stable URL. Reuse recorded configuration, branding, partner and App IDs, networks, RPC and WalletConnect settings. If the checkout, upstream or deployment target is ambiguous, resolve it before changing it; never replace a missing customized checkout with a fresh clone.
2. Preserve current tracked, untracked and ignored partner files, including local and hosted environment settings. Before integration, create a private recoverable backup or equivalent safe snapshot of the existing source and configuration, keeping secrets out of logs and public artifacts. Preserve deployment credentials and provider links; do not upload backups. Record the current revision, upstream baseline, local changes and previous verified deployment/rollback reference without recording secret values.
3. Identify the trusted official upstream and the intended source branch or revision from the user's request or verified project provenance; for an ordinary sync use the official default branch. Fetch it, inspect the incoming changes and their impact on partner customizations, dependencies, configuration and deployment. Integrate the selected revision without resetting, force-pushing, discarding changes, or switching the user's checkout to an unrelated branch. Use a safe temporary worktree or another reversible method when appropriate. Resolve routine conflicts while preserving partner intent; if a conflict or migration cannot be resolved safely, leave the original work recoverable and explain the blocker. Do not commit or push unless separately authorized. Record the actual integrated revision; an incomplete or ambiguous integration is not success.

## Verify and redeploy

Apply the relevant update, build, security and deployment checks from [Spot DEX launch](../spot-dex-launch/SKILL.md), using the updated checkout's current instructions. Preserve server-only RPC secrets, partner settings and the existing paid RPC configuration; never expose URLs or credentials. Reinstall dependencies using the updated project's documented lockfile workflow when needed. Run its typecheck, lint and production build; check the updated app and affected desktop/mobile flows without live financial transactions. Verify the partner build's developer-tool restrictions and server-side RPC rate-limit protections remain effective when relevant.

Verify the existing provider account, team, site ID and target against the deployment record and actual provider state. Follow the existing framework-aware deployment workflow, including draft verification and production checks, on that same site and stable URL. If access, shared rate limiting, build or required checks are blocked, do not claim a successful update; explain what remains and preserve the previous deployment. For an ambiguous upload or publish, inspect provider deployment history before retrying. Do not change provider, DNS, wallet origins or activation unless explicitly requested.

Update the private deployment record with upstream revision, checks, deployment ID, actual URL, rollback reference and remaining blockers, without secrets. Report the changes incorporated, verification results and whether the existing live site was updated, remains on the previous version, or is uncertain. Publication does not establish trading activation.
