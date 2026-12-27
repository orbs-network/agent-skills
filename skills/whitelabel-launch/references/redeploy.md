# Redeploy after adding a product

A feature flag change requires a fresh build. For an existing live site, carry
the change through production on the same project and URL. Honor explicit
preview-only limits and approval gates. Do not ask for permission twice when
the user already authorized this update.

1. Confirm the provider, account, project ID and stable URL against the checkout,
   deployment record and provider state. Save the last verified deployment and
   prior settings for rollback. Never create a replacement site. If the app has
   never been deployed, verify locally and report that first publication is pending.
2. Apply the changed settings to preview and production build and runtime scopes.
   Include the chosen theme files. Rebuild and follow [release checks](verification.md).
   Check both products in the preview before promoting the reviewed changes.
3. Redeploy and verify both products at the original production URL. Check the
   product links, direct route loads, identity, branding and theme on navigation.
   Record the new deployment ID, URL, rollback reference and checks in the
   [deployment record](deployment-record.md). Report trading approval separately.
4. If blocked, keep the previous working deployment available and identify what
   remains. If publication is uncertain, inspect provider history before retrying.
   A local flag or successful build alone cannot establish a live update.
