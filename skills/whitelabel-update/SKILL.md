---
name: whitelabel-update
description: Check and integrate official Orbs whitelabel template updates in an existing partner checkout during a build, update or Spot/Perps addition. Preserve customizations and the original deployment.
---

# Update a partner site

For a standalone request read the [launch policy](../whitelabel-launch/references/launch-policy.md)
and [locate the project](../whitelabel-launch/references/workspace-setup.md).
A Portal registration or missing website URL does not establish deployment status.
Recover a known missing project before editing. Leave API integrations and
unrelated apps alone. A standalone frontend requires a separate migration.

## Sync the template once per request

Run this step on an existing checkout before configuring or adding products.
When called from launch or add-product, return to the caller after this step.
Skip a second fetch in the same workflow, a fresh clone of the current template,
design-only revisions and publication of an already reviewed build. Honor explicit
version pins and requests to skip updates.

1. Read checkout instructions, README, SWAP.md and private DEPLOYMENT.md.
   Verify the checkout, branch, remotes, working changes, product identities
   and last integrated template commit. Resolve identity conflicts first.
2. Fetch the [official template](https://github.com/orbs-network/whitelabel-frontend)
   default branch tip or requested revision. Verify the source independently of
   the local remote name. A partner fork can be origin. Never replace its remote
   or merge private monorepo code. Compare the fetched commit to the recorded
   integrated revision and local history. If the record is absent, establish
   the baseline from verified shared history and actual changes. Account for
   previously applied patches without merge commits. If already integrated,
   skip the merge and continue requested work.
3. If the fetch fails, report that freshness is unknown. Continue compatible
   local preview work with the existing version. If the baseline is unclear
   or histories diverged unexpectedly, preserve the checkout and investigate
   before applying changes. Never reset, downgrade, force-push or clone a
   replacement to resolve a conflict.
4. Before changing files, [back up the project](../whitelabel-launch/references/deployment-record.md).
   Review the upstream changes, migrations, dependencies and route behavior.
   Apply only the missing changes with a reversible three-way integration.
   Protect tracked, untracked and ignored files, including local edits. Use an
   isolated worktree when needed. Keep the partner branch and avoid automatic
   commits, pushes and uploads. Resolve routine conflicts preserving local
   intent. Keep unresolved changes isolated and ask only for consequential
   choices that cannot be inferred.
5. Preserve custom components, layout, assets, shared and product themes,
   APP_ID, operator, flags, wallet configuration, RPCs, pending orders, fees,
   referral safeguards and deployment links. Migrate settings using the
   target README. Verify exact Spot and registered Perps IDs independently.
   Never copy a shared ID to both fields without both assignments. Defer
   hosted configuration changes until authorized publication.
6. Re-read changed instructions. Install with `yarn install --frozen-lockfile`
   when needed. Validate the integrated checkout locally using the applicable
   [checks](../whitelabel-launch/references/verification.md). Record the fetched
   commit as integrated only after successful integration and validation.
   Keep the live revision unchanged. Report any remaining gaps. If blocked,
   skip dependent changes and preserve the last working version.

## Finish a standalone update

Show the [working preview](../whitelabel-theme/SKILL.md) with a short summary
of updates and retained customizations. For an authorized publication follow
[stage 3](../whitelabel-launch/SKILL.md#3-publish). Keep the existing provider,
account, DNS, project and URL. Report local and live revisions separately.
