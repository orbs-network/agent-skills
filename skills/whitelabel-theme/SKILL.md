---
name: whitelabel-theme
description: Apply or revise a white-label brand and light/dark theme in the combined whitelabel app or one product from a name, logo, color, or visual brief. Use for partner branding and appearance changes in this repository.
---

# Brand whitelabel

For aesthetic revisions, match the [private record](../whitelabel-launch/references/deployment-record.md), checkout, APP_ID, product IDs and preview origin locally. Reuse the verified server or restart it if needed. Skip cloning and installation for a verified working checkout. Reuse preview access when available. If identity is unclear, return to [setup](../whitelabel-launch/SKILL.md).

Read the branding sections of `README.md` and `SWAP.md`, `.env.example`, and `lib/partners/types.ts`. Reuse the supplied name, assets, colors, and mode; preserve unrelated existing settings on revisions. If a detail is unspecified, choose a sensible reversible default and say what was inferred. Offer text-only branding if no logo is supplied; do not invent a logo.

An explicit visual reference such as “make it look like Uniswap” authorizes changes to layout, spacing, typography, navigation and component styling within the requested scope. A color-only reference changes only colors. Keep the partner identity, responsive accessibility, wallet and trading logic, warnings and safeguards intact. By default preserve the reference app's layout, spacing, typography, responsive behavior, and components. Change only branding (name, logo, colors, and related metadata) unless the user explicitly requests another UI change. The chosen app and Spot partner IDs must not change the layout.

During a launch, reuse the launch skill’s favicon decision without asking again. Use the selected asset for `APP_ICON_URL`. When skipped, retain the current partner icon or the generic custom-brand fallback.

## Show the full DEX and revise themes

Use [whitelabel-add-product](../whitelabel-add-product/SKILL.md) for product enablement.
For a first look, reuse existing colors unless the user already chose changes.
Never block the preview on an optional palette choice.

1. Run the regular trading app with `SPOT_BRAND_PREVIEW=false` and developer
   tools off. Reuse a verified running preview or start `yarn dev` on a free
   loopback port. Confirm the actual origin and partner before sharing.
   Follow [preview access](../whitelabel-launch/references/launch-policy.md#preview-access)
   for local and cloud environments. Arrange an accessible private preview or
   an authorized hosted draft yourself. Never ask the partner to run commands.
2. Open the working app for the user when possible. Give clickable links on the
   same origin to each enabled screen. For combined apps include Spot `/swap`,
   Perps `/trade/BTC` and Portfolio `/trade/portfolio`. Show how to open
   orders with **Activity** in the Swap panel. Omit a separate Orders link.
   Check the final rendered screens and navigation. Keep the preview running
   during review. Share only links the partner can open.
3. Show how to switch light and dark modes. Offer to keep the current look,
   change Spot only, change Perps only, or change both together or independently.
   Ask for desired changes in the context of the running preview. Honor choices
   already supplied and delegated design. Keep unrelated settings intact.
4. Apply requested revisions locally, refresh and recheck affected screens in both modes on desktop and mobile. Update the review record.
   Return the updated links and describe the changes. Finish requested design
   review before publication. Never treat preview or theme edits as upload consent.

## Choose the scope

The app merges shared styles with light and dark overrides from
`lib/partners/spot-theme.ts` and `lib/partners/perps-theme.ts`. Check support
in the target checkout before promising separate palettes.

- **Reuse** — Empty overrides inherit both modes. If the existing product has
  custom overrides, match them in the new product's file only when requested.
- **One product** — Edit only its theme file. Leave the other palette unchanged.
- **Two independent palettes** — Apply the requested colors to each file separately.
- **One shared palette** — Use the shared settings below. Review existing overrides
  that mask the requested changes and reconcile only those in scope.

Override the requested `PartnerStyles` fields for `light` and `dark`, for example
`dark: { colors: { primary: "#ac3399", primaryForeground: "#ffffff" } }`.
Use six-digit hex for Perps chart colors. Check contrast in each mode and
switch between products and back to verify isolation. Keep the identity, logo
and shared mode switch unless explicitly requested. Include selected theme
files and settings in the reviewed build.

## Apply identity and palette

Put partner assets in `public/` and configure the ignored `.env.local`, preserving unrelated entries. The example env file is intentionally minimal; add optional brand and theme variables to `.env.local` as needed. Preserve existing overrides. `VITE_APP_NAME` and `VITE_LOGO_URL` take precedence over `APP_NAME` and `APP_LOGO_URL`. Use `APP_ID`, `VITE_APP_NAME`, `APP_WORDMARK`, `APP_LOGO_URL`, `APP_LOGO_ALT`, `APP_ICON_URL`, `APP_APPLE_ICON_URL`, `APP_TITLE`, `APP_DESCRIPTION`, and `APP_TRADING_LABEL` as appropriate. Set a stable non-`orbs` `APP_ID` to identify the deployment. The reference layout is independent of app and Spot partner IDs. With a custom brand and no image, navigation uses text and a generic icon; provide actual partner icons when available. Check image proportions and avoid duplicating a wordmark already in the logo.

`APP_DEFAULT_THEME` is `light` or `dark`. Set `APP_PRIMARY_COLOR` to a six-digit brand hex to generate both palettes; use the JSON overrides below only for requested refinements. `APP_THEME_LIGHT` and `APP_THEME_DARK` are single-line JSON objects using `PartnerStyles` properties, including nested `colors`, not CSS variable names. Values are CSS strings; the parser rejects unknown keys, empty values, semicolons, braces, and markup. Quote the JSON in the env file, especially hex values containing `#`. See `lib/partners/config.ts`, `lib/partners/themes.ts`, and `lib/partners/styles.ts` for merging and the mapped variables.

Without `APP_PRIMARY_COLOR`, unspecified values inherit the Orbs light and dark palettes. Explicit JSON values override the generated palette. For a complete rebrand, check both palettes: background, foreground, card and popover surfaces, primary and its foreground, secondary, muted, accent, borders, input, ring, chart and sidebar colors, plus navigation, form, selected tab, and settings surfaces where needed. Changing only `primary` does not recolor these inherited values. Set accessible text/action contrast and keep error semantics recognizable. Preserve reference geometry and fonts unless explicitly asked to change them; do not change unrelated trading behavior or replace the app's component system.

## Check the actual app

Use hot reload for styling edits. Restart the development server after editing env values. During iteration check only affected screens and interactions. For final review, complete these checks across the app. Check Perps charts, order forms and portfolio, plus Spot swaps and history where enabled. Preview desktop and mobile, both modes, navigation, trading forms, menus and wallet dialog where available. Check focus, disabled states, visible contrast, icon and logo loading, metadata, and overflow. A stored theme can override `APP_DEFAULT_THEME`; use a fresh browser context to check the first visit. Verify `APP_THEME_*` in the rendered CSS and review the real UI rather than just a swatch. Preserve the developer playground when restyling the reference checkout; for partner setup, follow the launch skill’s developer-tools build setting. Use the regular trading app for launch reviews. Reserve isolated brand preview for diagnostics. Reserve the [full release checks](../whitelabel-launch/references/verification.md) for publication or explicit validation. Report blocked states. A theme request does not itself authorize deployment.

Compare the reference app and the branded app side by side at matching desktop and mobile viewport sizes in both light and dark themes. Use corresponding routes and UI states, including navigation, trading forms, history, menus, and dialogs when available. Confirm the same layout, spacing, typography, components, and responsive behavior, allowing the requested branding differences. Use an accessible reference deployment or an unmodified reference checkout; fix unintended differences and report any comparison that could not be performed.
