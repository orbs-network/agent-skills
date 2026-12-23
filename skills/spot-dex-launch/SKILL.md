---
name: spot-dex-launch
description: Configure, preview, publish, or update a partner-owned Spot app from a short brief, including branding, deployment, and a separate trading-activation handoff. Use when a user wants to launch, white-label, or set up their own Spot trading app.
---

# Set up a Spot partner app

Turn a partner's brief into a branded copy of this app, preview it, and (when asked) publish it to an authorized host. Keep messages to the user short and non-technical; make routine technical choices yourself.

## Shared workflow

Read the [shared launch policy](../launch-policy/SKILL.md) and its workspace setup instructions before preparing the project. Load shared references from the official `master` branch, using the same verified checkout as this skill for consistency. Load hosting selection only for an authorized publication, Netlify guidance only for Netlify, and wallet setup when applicable. Keep the product-specific configuration, checks and review gates below. If instructions are unavailable, continue local work and use the documented product fallback where it covers the missing step.

## Ground rules

- **Customize, don't rebuild.** Reuse a suitable checkout on its current branch, preserving unrelated changes. If none exists, obtain the official Orbs Spot source in a suitable local folder; a GitHub account or hosted fork is not required for local setup or direct deployment. Create a partner-owned hosted fork only when requested and authorized. Do not propose or create a setup branch, switch branches, scaffold a replacement, reset, reinitialize, or overwrite local changes unless the user explicitly requests it. Follow current source and `README.md` if these instructions are stale.
- **Branding only.** Keep the reference layout, spacing, typography, components, responsive behavior, swap/advanced-order forms, quote protections, wallet guards, history, cancellation and settlement. Change other UI only on explicit request.
- **Nothing invented.** Never fabricate logos, RPC or WalletConnect credentials, contracts, a partner ID, or activation. If something is missing, continue with what you can and report what it blocks.
- **Secrets stay private.** The user may provide an RPC endpoint URL, including its embedded provider credential, for the agent to configure; prefer a secure input method when available. Never ask for passwords, standalone tokens, private keys or seed phrases in chat; the user signs in to services in their own browser. Treat RPC URLs as secrets: never repeat or print them, and never put them in `NEXT_PUBLIC_*` values, source, logs or `DEPLOYMENT.md`.
- **Authorization.** A request to launch or deploy authorizes publishing to the user's intended account within their stated limits. It does not authorize Git commits or pushes to any repository, spending, paid upgrades, auto-recharge, DNS changes, custom-domain purchases, messages to third parties, or signing/sending transactions. Perform these only when explicitly authorized.
- **Publication ≠ activation.** A live site, a build, or SDK initialization does not prove the partner or its chains are enabled for trading. Always report the two separately.

## 1. Read and plan

Read `README.md` (white-label and deploy sections), `.env.example`, the [spot-theme skill](../spot-theme/SKILL.md) and, if present, the ignored `DEPLOYMENT.md`. Reuse the recorded folder, site and settings after verifying they belong to the intended partner. A record may describe a blocked or incomplete launch: resume any unfinished setup and verification. For an established deployment, apply the requested change and run the relevant checks rather than repeating completed setup.

Collect from the brief, asking only for what is missing and necessary:

| Value | Variable | If missing |
| --- | --- | --- |
| App name, logo, light/dark default, primary color | `APP_*` (see spot-theme) | Ask once; offer text-only branding; choose reversible defaults if the user delegated design |
| Spot API partner | `NEXT_PARTNER` | Always set `NEXT_PARTNER=launch` for a DEX launch, including local previews and hosting builds. |
| DEX ID | `NEXT_PLATFORM` | Copy the submitted DEX ID from the brief, preserving case. A nonblank value forces `launch` even with a partner override. The app passes the trimmed ID as the SDK’s `platform` option. If the ID is pending, preview locally and confirm the submitted value before publishing. |
| Stable app ID | `APP_ID` | Use the supplied deployment ID, or derive a unique, non-`orbs` camelCase ID from the app name with an `App` suffix. Keep it stable if the DEX ID changes before publication. |
| Chains and RPC | App defaults; optional `RPC_URLS` or `RPC_URL` overrides | Use the app’s default RPC endpoints unless the user requests an override. Determine intended networks from the brief and app configuration |
| WalletConnect project | `NEXT_PUBLIC_PROJECT_ID` | Optional. Reuse the partner’s existing ID or offer the pairing choice below during setup. |

Ask about the favicon with the other branding choices: “What would you like as your favicon, the small icon beside your site’s name in a browser tab? You can upload an icon, use your logo, or skip it.” Reuse an existing choice on updates.

For a new Spot site, ask once during setup if the partner has not supplied an ID or already made a choice: “Would you like people to connect mobile wallets by scanning a QR code? You can provide your WalletConnect project ID, get help creating one, or skip this. Browser wallets and Safe work either way.”

If they provide a public project ID, configure it as `NEXT_PUBLIC_PROJECT_ID`. If they want help creating one, follow [WalletConnect setup](#walletconnect-setup) and guide them through creating their own Reown project and finding its public ID. If they skip or leave the question unanswered, continue the launch with pairing deferred. Preserve an existing partner-owned ID on updates.

### Networks and RPC

- Compare requested networks with `SPOT_CHAINS` in `lib/consts.ts`, the configured RPC networks and the published `launch` network list. Check the resulting intersection in the trading forms. Report chains outside the template trade forms separately from partner activation. Infer intended networks from the brief, existing partner settings and the app's supported networks. If they cannot be determined and the choice matters, ask which networks customers should trade on.
- The app's default RPC endpoints require no partner account or RPC configuration. Verify their availability and network identity using the current README's checks; report failures or rate limits without claiming a paid provider is required. If the user chooses custom endpoints, follow the README's network selection rules and keep credentials server-side. Public defaults can see users' IP and wallet addresses and may throttle or become unavailable; report relevant limitations at handoff.

## 2. Configure

1. Use the Node version in `.nvmrc` and the versions documented in `README.md`; run `yarn install --frozen-lockfile`.
2. Put assets in `public/` and reference them with root-relative paths (`/brand/logo.svg`).
3. Write partner values, including custom RPC endpoints only if requested, into the ignored `.env.local`, keeping unrelated entries. Map chain-specific endpoints to `RPC_URLS`, or use `RPC_URL` for a chain-aware gateway. Apply branding with the spot-theme skill. Do not print secret values or expose them in command output.
4. Supply `NEXT_PARTNER`, `NEXT_PLATFORM` and `APP_*` at build time and server runtime. The root layout exposes both Spot IDs as public HTML attributes. Reload the page after changing them locally. Restart development and rebuild for changes to `NEXT_PUBLIC_*`, branding or the RPC network list.

## 3. Configure the partner build

Set `NEXT_PUBLIC_DEVELOPER_TOOLS=false` in the local and hosting build environments. Keep the reference tools in source. Verify that the playground and inspector return 404 and that debug, partner and API query parameters cannot select a different partner or backend. Preserve existing pending-order lookup and recovery.

## 4. Preview and validate

For a Partner Portal launch, display the operator’s exact legal name as plain text in a visible footer at the bottom of the trading page. Use the name from the brief. If it is missing, ask the partner before publishing. Never infer it from the DEX name. Verify the footer in the preview on desktop and mobile.

1. For an isolated design review, run `SPOT_BRAND_PREVIEW=true yarn dev` and open the home page. Verify the configured name, logo and theme at desktop and mobile widths. This local view shows branded swap panels with wallets and live quotes disabled. Before asking for design approval, open the live preview in the user-visible app window and share a clickable local URL that the user can open in a browser. Keep the server running while they review. If either view or link cannot be made accessible, explain the limitation and resolve it before requesting approval; do not claim the user saw it. Show revisions in the window and provide their browser link again. If the request ends at a branding preview, report what was reviewed and stop.
2. For the full app, use the default RPC configuration or the user’s requested override and restart without preview mode. Run `yarn test:rpc-order` for partner and network routing, `yarn typecheck`, `yarn lint` and `yarn build`, followed by `yarn audit --groups dependencies`. Check branding, metadata, light/dark themes, swap and advanced-order forms, history, menus and the wallet dialog using read-only interactions.
3. Compare the configured interface with the unmodified reference at the same sizes and themes using the reference URL from the README or a temporary detached worktree. Keep the partner checkout on its current branch. Report any checks blocked by missing access.
4. Respect requested design review and publication approval. An instruction to finalize the design alone authorizes design completion only. If publication was already authorized, proceed after the required checks and approvals.

## 5. Select hosting and publish

Follow shared hosting selection after the requested design review and publication approval. Supply the Next.js deployment requirements below when evaluating each provider.

For every host, confirm the installed Next.js version, server route support, build/runtime environment, account plan and current commercial-use terms. Use supported framework-aware builds, never a static export or SPA fallback. Set NEXT_PUBLIC_APP_URL to the verified site origin for wallet metadata and rebuild with the final value. Confirm the intended source, `NEXT_PARTNER=launch`, submitted DEX ID in `NEXT_PLATFORM`, supported networks, server-only secrets, API input and method restrictions, and shared rate limiting. Verify the draft before production and the stable URL afterward. Preserve existing project linkage and record any available rollback path. Do not request paid changes without authorization. Git-connected deployment is optional and requires explicit authorization for commits and pushes.

For Vercel, use the existing `vercel.json` where suitable and check [current Vercel terms](https://vercel.com/legal/terms) and [CLI guidance](https://vercel.com/docs/projects/deploy-from-cli); Hobby is restricted to personal, non-commercial use. For Cloudflare or another host, check its current official Next.js adapter and route-handler compatibility before choosing it. Do not claim a provider workflow is verified until the actual deployment checks pass.

### Netlify

Follow the Netlify procedure from the shared workflow on `master` for sign-in, account ownership, cost and site naming. If unavailable, use the [Netlify fallback](references/netlify-fallback.md). In either case apply the [Spot-specific Netlify requirements](references/netlify-requirements.md) for build, environment and rate limiting.

## WalletConnect setup

When configuring or handing off WalletConnect, load the WalletConnect skill from the shared workflow on `master`. Keep Spot's `NEXT_PUBLIC_PROJECT_ID` build-time configuration and the verification and handoff steps below. If the shared skill cannot be accessed, follow the [local WalletConnect fallback](references/walletconnect-fallback.md) and report that the shared skill was unavailable. WalletConnect is optional and must not block launch when no ID was supplied.

## 6. Verify

On the draft and then the production URL: HTTPS, branding, metadata and assets, desktop and mobile, light and dark, keyboard access, direct loads and refreshes of routes, and console/network errors. Check that unsupported RPC methods, networks and malformed inputs are rejected without forwarding, and shared limits are enforced; make read-only requests to the server routes for each enabled chain, then check quotes and the wallet dialog. Verify the rendered `data-spot-platform` matches the submitted DEX ID. Check quote requests for `partner=launch` and `platform=<DEX ID>`, and wallet history for `exchange=launch` and `platformId=<DEX ID>`. Verify `/orders/new?platform=<encoded DEX ID>` through source or offline tests. Confirm the partner build disables the developer routes and query overrides. If WalletConnect is configured, the exact production origin must be allowed in its dashboard; test pairing separately. Do not sign, approve, send or trade without explicit authorization. Report unverified checks as unverified.

## 7. Record and hand off

Create or update the ignored `DEPLOYMENT.md` (also after a blocked launch) with: app name, `APP_ID`, `NEXT_PARTNER=launch`, submitted DEX ID (`NEXT_PLATFORM`), source folder and upstream revision, asset paths, provider/account/team and site ID, draft and production URLs, pricing source and check date, environment variable names with configured/blank status (never values), rate-limit status, checks performed, and outstanding hosting or activation work. End it with a short update prompt naming the folder, this skill, the record and the site.

Tell the user, briefly:

- the production URL (only once verified), or what is pending;
- what was confirmed about trading activation for this DEX ID and each requested chain, and what was not;
- optional next steps, including a custom domain and any WalletConnect work the partner requested;
- to return to the Partner Portal if they started there.

## Later updates

Reuse the verified folder, site and settings from `DEPLOYMENT.md`. Resume any unfinished setup or checks recorded there. Keep existing customization, apply the requested change and rerun the relevant checks; when publication is requested, deploy a draft, then production. Pull upstream changes only when the user asks; merge them without discarding partner customization, and re-check step 3 afterwards because upstream may add new developer surfaces.
