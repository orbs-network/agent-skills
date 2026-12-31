---
name: hosting-selection
description: Select hosting for an authorized partner application launch or update, or deploy to Netlify using the application’s framework and security requirements.
---

# Select and configure hosting

First obtain the application skill's deployment profile: framework and runtime (static or server), build and route requirements, build/runtime environment and secret scopes, required network or shared persistent rate-limit protection, and verification checks. Do not infer that a static upload or a free plan supports a server application. Inspect existing links, deployment records, configuration and authorized provider accounts without exposing credentials.

## Check access without starting login

Before listing projects on **any** provider, including during discovery, require
evidence of an authorized session from a connected account or a credential
presence check that cannot prompt, open a browser or start a device flow.
Never expose credential values. Confirm account identity with an authenticated
read-only operation guaranteed to fail without interaction. Only then list
projects using the same non-interactive access. CLI flags alone are insufficient.
Never probe with Vercel project listing, whoami or other commands that might
start login. If safe access is absent, expired, ambiguous or unverified, skip
the listing and mark remote state unknown. Never infer that no site exists.
Keep local work moving. Defer login until an authorized hosted preview, requested publication or explicit account setup requires it.

## Choose hosting for the partner

1. Preserve an existing verified account, team, site and URL unless migration
   was requested. Recover missing access before updating. Never create a
   replacement because a session expired or a local link is missing.
2. Honor a compatible provider or infrastructure preference. Otherwise prefer a
   suitable partner-owned connected account, then select a compatible service
   based on current terms. Verify commercial eligibility, security, plan, quotas,
   overages and pause behavior against official documentation and the actual
   account before creating or uploading. For free-only launches exclude paid
   plans, automatic charges and unverified terms. Never spend or upgrade without
   explicit consent. If no option qualifies, keep the preview and explain why.
3. Recommend one path in plain language. Explain that hosting puts the site
   online at a public address, name the service and mention material limits.
   When approval is outstanding offer “Publish for me” first, with the option
   to use an existing account or choose a provider. Skip the menu when already
   authorized. Only when needed, guide the user through official browser signup,
   sign-in or MFA for that service. Verify access again before listing projects.
   Reconcile existing sites before creating anything.
4. For a new whitelabel site, choose an available readable provider address
   based on the DEX name by default. Honor supplied addresses and ask before
   substituting one. Confirm availability with the provider. Never create
   throwaway sites. For other apps follow the caller’s address policy or ask
   when selection is undelegated. Never purchase a domain or change DNS as
   part of this default. Offer optional domain setup after verification.
5. Follow [the Netlify procedure](references/netlify.md) if selected. Apply
   the calling skill's checks and authorization for each public draft,
   production upload and replacement. A local preview grants none of these.
