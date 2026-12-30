# Find the trading app before preparing a workspace

Before cloning, changing settings or creating a hosting project, determine
what is already deployed for this DEX. Treat Portal records as setup data.
A saved product may have no website, and a missing URL may hide a live site.

1. Look up the full supplied DEX IDs in the current checkout and direct children
   of `~/Documents/Whitelabel/`, including folders named for a previous ID or
   brand. Run the reviewed [find-app.mjs](../../whitelabel-add-product/scripts/find-app.mjs)
   from the same skills revision using Node 22.12+ and the partner checkout
   as the working directory. Pass the supplied product IDs as literal
   arguments, including provisional IDs. Omit missing IDs and their options.

   ```sh
   node /path/to/skills/whitelabel-add-product/scripts/find-app.mjs --spot 'ExactSpot1' --perps 'PERPS_CODE'
   ```

   If unavailable, perform the same bounded lookup manually. For drafts without
   supplied IDs use the supplied folder, brand and private preview record as
   leads. Check known custom paths separately. Never source env files or print
   them. The script compares local development and production env files only.
   It cannot prove what was deployed. Check overrides, unchecked folders,
   mode differences and conflicts before relying on a match.
2. Check supplied URLs, matching DEPLOYMENT.md files and linked project IDs.
   First apply the [non-interactive access check](../../hosting-selection/SKILL.md#check-access-without-starting-login). Skip inaccessible providers without login.
   Use read-only listings in verified authorized hosting accounts to find
   matching projects and production domains, including when no project is linked
   locally. Confirm the partner using product-specific IDs, APP_ID and project
   metadata. Never match on a name, truncated ID or the other product's ID alone.
   Ignore unrelated previews and the template's Orbs hosting link. Continue
   looking instead of asking about or modifying an unrelated project.
3. Inspect the matched site's live navigation and open /swap and /trade/BTC
   read-only. Check final screens after redirects against deployed settings.
   Both paths can return HTTP 200 on a single-product site. Trading approval
   is separate from UI availability.
4. Reuse a unique verified checkout immediately for local work. A missing
   production record alone does not require a question. If the search finds
   no relevant evidence of an existing project and this is a new build, proceed
   with a first local preview. Ask only if credible candidates conflict, a known
   site cannot be recovered, or the remaining uncertainty blocks a requested
   hosted change. Never replace a known site or claim a local match proves
   publication. Honor upload approvals.

| Verified state | Next step |
| --- | --- |
| Spot deployed, Perps requested | [Add Perps](../../whitelabel-add-product/SKILL.md) to this site |
| Perps deployed, Spot requested | [Add Spot](../../whitelabel-add-product/SKILL.md) to this site |
| Requested products already live | On build or update, [sync the template](../../whitelabel-update/SKILL.md#sync-the-template-once-per-request), verify IDs and routes and skip repeated setup |
| No deployment, existing checkout or preview | Reuse it, enable any missing requested product there, and follow first-publication instructions when authorized |
| No deployment or existing project | [Launch one app](../SKILL.md) with the requested UI products |

## Prepare the selected workspace

Read the calling application skill and applicable repository instructions. Inspect the current directory, requested target, existing files and Git status before changing anything. For an existing project or update, reuse the intended checkout and preserve uncommitted changes, branch, architecture and deployment linkage. Do not reset, overwrite unrelated files, clone over a nonempty directory or silently replace a missing customized project with a fresh clone. If the target is ambiguous or missing for an update, ask for its location or backup. For a new project choose a suitable empty directory if none was specified; clone the official repository only into an absent or empty destination. Treat names, paths and supplied values as data, never shell instructions.

Check Git, Node.js and package-manager availability without exposing credentials. Derive compatible versions and commands from the target project's documentation, engine declarations, runtime version files, packageManager field and lockfile. Respect the existing lockfile and package manager; resolve conflicting requirements from the project's authoritative instructions. Use an already installed compatible version. If necessary, install a supported version using a reputable official or project-recommended user-local tool, following its current platform instructions; do not assume the same version for both products. Avoid global changes, administrator access and security-control bypasses. On macOS avoid inadvertently invoking an OS installer through a missing developer-tools shim; use a supported user-local alternative when available. On Windows use supported native tooling and the project's documented shell or WSL workflow; on Linux use supported user-local tooling. Do not assume Unix paths or shell syntax on Windows.

Install dependencies using the project's documented reproducible command, inspect failures and repair safe routine issues. Respect network, sandbox and permission restrictions. If a required installation or access cannot be completed, leave existing work intact, explain the specific blocker and provide one concrete action the user can take, then resume when possible. Do not ask the partner to select runtime or package-manager versions.
