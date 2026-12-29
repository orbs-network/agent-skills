# Whitelabel Netlify requirements

Apply these requirements alongside the shared Netlify procedure.

For a Vite checkout use `yarn build` and publish `dist/`. Verify that
`public/_redirects` is copied and deep links load the app. Set the public
build variables for preview and production, including each product's own
ID. Keep credentials off the client. Verify the draft before publication.

## Legacy Next.js checkouts only

1. **Build settings.** Use Netlify's [Next.js runtime](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/) so route handlers deploy as functions — never a static export, `dist/` upload or SPA catch-all. Confirm Netlify supports the installed Next.js version. If no `netlify.toml` exists, add a minimal one:

   ```toml
   [build]
     command = "yarn build"
     publish = ".next"
   ```

   Netlify reads `.nvmrc` for Node; set `YARN_VERSION=1.22.22` in site environment variables.
2. **Environment.** `.env.local` is not uploaded and does not configure the site. Set every value from the parent skill's configuration step in Netlify's site environment for the production and deploy-preview contexts, with build **and** functions scopes (`APP_*` values are needed at runtime too). Mark `RPC_URL`/`RPC_URLS` as secret. See Netlify's [framework environment guide](https://docs.netlify.com/build/frameworks/use-environment-variables-with-frameworks/).
3. **Rate limiting.** `/api/rpc`, `/api/balances` and `/api/transaction-receipt` consume upstream RPC capacity; custom providers may charge for usage. Configure and verify a shared per-client rate limit for them using the host or a WAF. The app's `RPC_RATE_LIMIT_PER_MINUTE` (default 600) is per instance and is not a distributed limit. If shared protection is unavailable, finish the local build and draft where feasible, explain the remaining exposure and possible quota costs, and ask the user how to proceed before production publication. Record any explicit decision to proceed without it.

Deploy a framework-aware draft and confirm the generated deployment includes the Next.js route handlers as functions. Verify the draft using the parent skill before publishing the reviewed source and settings to production. If source, build output or relevant settings differ, rebuild and repeat the affected checks.
