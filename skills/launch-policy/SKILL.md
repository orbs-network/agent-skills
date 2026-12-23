---
name: launch-policy
description: Apply shared partner onboarding policy and handoff when creating, publishing, updating, or integrating an Orbs-powered DEX. Use with the relevant application skill, which owns product-specific requirements.
---

# Partner launch policy

Treat the partner as non-technical unless they show otherwise. Inspect the request, existing project, tools, configuration and available authorized accounts before asking. Use values already supplied; choose routine technical settings and sensible branding defaults. Reuse supplied or approved public brand assets, preserve an existing DEX's architecture and branding, and ask at most one consolidated optional branding question when helpful. Ask only for missing essential information, a meaningful product decision, personal authentication or authorization that is actually required. Explain a necessary choice in plain language with a recommendation. Continue after successful steps without repeated confirmations.

Distinguish local/private preview, public preview, publication, update and existing-project integration. Honor explicit review gates. A request to launch and publish can authorize creating the intended new site; it does not authorize replacing an existing production site, purchases, paid upgrades, unexpected charges, exposing secrets or financial transactions. Identify an existing target before updating it. Prefer a suitable free plan or existing account, check actual terms and quotas, and obtain explicit consent before spending. Respect agent permissions and sandbox restrictions.

Use official login/OAuth flows for authentication; never request passwords, recovery phrases, private keys or account tokens in chat. Use supported secret storage and never commit secrets. Do not claim access or success without evidence. For a new integration, keep the requested partner ID and networks separate from confirmed assignment. While activation is pending, use local fixtures for signing and transaction lifecycles and run read-only discovery only against verified configuration. Never select a live example partner as a fallback. Never perform real swaps, deposits, withdrawals, approvals, orders or other wallet transactions during default verification. If blocked, preserve work, state what is unverified and give the smallest necessary next action.

For an existing DEX, infer the integration path from the installed SDK, framework, current routing code and requested features. If product scope is still unclear, ask which trading features the partner wants. A branding review can proceed before RPC signup when the app supplies a local display-only preview.

For preparation follow [workspace-setup](../workspace-setup/SKILL.md); when publishing follow [hosting-selection](../hosting-selection/SKILL.md) and the chosen provider instructions. The application skill supplies the product configuration, security requirements, checks and activation process. For optional WalletConnect follow [walletconnect-setup](../walletconnect-setup/SKILL.md) only when relevant.

## Portal launches

Reuse confirmed choices and explicit skips from the brief and verified deployment record. With delegated design, choose defaults for missing preferences, use text branding and a generic icon if needed, and defer optional wallet pairing. Otherwise combine outstanding design questions into one request. Record decisions for updates. Delegating design never grants upload, replacement or spending permission.

Before each public draft or production upload, verify all of the following. Keep local preview available while resolving missing items.

- The brief’s confirmed Builder name matches the rendered trading footer exactly after `Operated by: ` on desktop and mobile. Preserve case, punctuation and internal spaces. Treat it as plain text. If absent or provisional, ask before uploading. Never substitute the DEX name or a wallet.
- The submitted DEX ID and selected networks match the reviewed build. Required product checks passed. Record the revision, build identifier and intended destination in the private deployment record. Recheck affected items after changes.
- The intended account and provider site ID are verified. Never identify a replacement by display name alone. Verify plan eligibility and costs. Honor free-only constraints and obtain permission for replacement.
- The requested design review and publication permissions cover this upload. Honor explicit “ask before publishing” instructions even with delegated design. Reuse valid authorization for the same target and scope.

## Handoff

Report only applicable fields, distinguishing local or public preview from verified publication: actual website URL and verification; trading activation as verified active, pending, or unknown; RPC configuration and optional wallet configuration as verified, action required, or not applicable. For integrations report changes, checks and deployment state when relevant. Never present a preview URL as a published production URL or infer activation from publication. Give the smallest next action and return to the supplied portal when relevant. Submit a verified website address only when the product documents an authorized submission route. Keep a non-secret record of the source and deployment target for future updates; never store credentials or secret values in it.
