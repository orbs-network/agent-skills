---
name: hosting-selection
description: Select hosting for an authorized partner application launch or update, or deploy to Netlify using the application’s framework and security requirements.
---

# Select and configure hosting

First obtain the application skill's deployment profile: framework and runtime (static or server), build and route requirements, build/runtime environment and secret scopes, required network or shared persistent rate-limit protection, and verification checks. Do not infer that a static upload or a free plan supports a server application. Inspect existing links, deployment records, configuration and authorized provider accounts without exposing credentials.

1. For an existing site, verify and preserve the actual account, team, site ID and target unless migration is requested. A failed login or missing local link is not permission to create a replacement. Resolve ambiguity before deploying.
2. Respect a requested provider if compatible. Otherwise reuse a suitable authenticated account with clear ownership. If no suitable account or preference exists, default to Netlify only if the deployment profile and actual plan support it. For Netlify, follow [the Netlify procedure](references/netlify.md), including when the user directly requests Netlify hosting.
3. Verify current provider documentation, account plan, commercial eligibility, quotas, overage behavior and security capabilities against the profile before creating a site or deploying. Do not weaken application security requirements to fit a host. Explain material limits; never incur charges or upgrade without explicit consent. If terms or compatibility cannot be verified, keep publication pending.
4. If the default or requested provider is unavailable or incompatible, investigate a supported alternative against the same profile and recommend one in plain language. Do not repeatedly ask the partner to choose technical providers. If none can be verified, report the blocker and continue local work. Guide official signup/login only when needed; the user handles credentials and MFA in the provider's flow.

For a new site, derive a readable provider-valid name from the DEX name and automatically resolve collisions; verify availability with the provider and report the accepted address. Honor an explicitly requested address; if unavailable or invalid, explain and ask for a replacement or permission to substitute. Do not create throwaway sites to test names. A public preview or production deployment requires the corresponding authorization; a local preview request alone does not authorize an upload. Application-specific deployment and verification remain with the calling skill.
