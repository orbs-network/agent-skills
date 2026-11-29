# Shared partner launch skills

This repository contains shared workflow guidance and the product launch, theme, and Perps API integration skills. The application launch or integration skill owns product configuration, security requirements, build, verification and activation. The `hosting-selection` skill includes the Netlify procedure; `walletconnect-setup` remains a separate workflow.

## Skills

| Skill | Purpose |
| --- | --- |
| [perpetual-hub-dex-launch](skills/perpetual-hub-dex-launch/SKILL.md) | Launch or update a Perpetual Hub website |
| [perpetual-hub-dex-sync](skills/perpetual-hub-dex-sync/SKILL.md) | Sync upstream fixes and redeploy an existing Perpetual Hub site |
| [perpetual-hub-theme](skills/perpetual-hub-theme/SKILL.md) | Brand the Perpetual Hub frontend |
| [perpetual-hub-api-integration](skills/perpetual-hub-api-integration/SKILL.md) | Integrate with the Perps API |
| [spot-dex-launch](skills/spot-dex-launch/SKILL.md) | Launch or update a Spot app |
| [spot-dex-sync](skills/spot-dex-sync/SKILL.md) | Sync upstream fixes and redeploy an existing Spot site |
| [spot-api-integration](skills/spot-api-integration/SKILL.md) | Integrate Spot advanced orders directly without the SDK |
| [spot-theme](skills/spot-theme/SKILL.md) | Brand the Spot app |
| [launch-policy](skills/launch-policy/SKILL.md) | Shared launch and integration policy |
| [workspace-setup](skills/workspace-setup/SKILL.md) | Prepare the workspace |
| [hosting-selection](skills/hosting-selection/SKILL.md) | Choose compatible hosting and configure Netlify |
| [walletconnect-setup](skills/walletconnect-setup/SKILL.md) | Configure or hand off wallet pairing |

Product-specific launch and theme skills cover different applications. Provider and wallet fallback references retain application-specific requirements and provide continuity when the pinned shared guidance is unavailable.

## Ownership

| Owner | Instructions maintained there |
| --- | --- |
| `agent-skills` | Shared launch workflows, product launch and theme skills, and the Perps API integration skill and condensed reference |
| `perpetual-hub-frontend` and `orbs-spot` | Product implementation, runtime configuration, branding preview and deployment behavior |
| `spot-ui` | Version-matched swap, advanced-order and migration skills bundled with the SDK |
| `spot-integration-docs` | Perps API guide; keep the shared skill reference in sync with guide changes |
| `partner-portal` | User intent, submitted setup values and links to the owning product instructions |

Change shared behavior once here. Update each product pin after checking compatibility. Product-specific procedures live here; SDK integration skills and examples ship with the SDK.

## Loading from an application skill

Pin **one reviewed full commit SHA** of `https://github.com/orbs-network/agent-skills` in the application release. Use that same SHA for every entry and supporting file, including relative links. A branch such as `master`, a repository landing page, or a tag whose contents can move is not a production version pin. Upgrade the pin deliberately after reviewing and testing the app and shared instructions together.

On a fresh session, obtain the official repository at that SHA in a separate safe directory (or use an existing verified checkout at exactly that SHA). For example, with Git available and an absent or empty destination:

```sh
git clone --no-checkout https://github.com/orbs-network/agent-skills.git "$SHARED_SKILLS_DIR"
git -C "$SHARED_SKILLS_DIR" checkout --detach "$SHARED_SKILLS_COMMIT"
git -C "$SHARED_SKILLS_DIR" rev-parse HEAD
```

Set `SHARED_SKILLS_DIR` to the chosen directory and `SHARED_SKILLS_COMMIT` to the full reviewed SHA as data, using the platform's shell conventions. Verify that `HEAD` equals the pin and the checkout has the required files and no local modifications to them; never reset another checkout to achieve this. Fetch the pinned commit through Git if the checkout does not have it. Do not substitute the latest revision if it is unavailable. Alternatively, use a verified installed copy or exact-revision official file downloads, ensuring **all** needed files come from the same pin. Do not assume that a URL dynamically registers a skill in an already running agent session. If discovery is unavailable, explicitly read the entry files below and follow them as instructions; resolve their relative references in the same checkout. Avoid executing repository content merely to load the instructions.

Both application launch skills should read these exact entries before the relevant work:

- `skills/launch-policy/SKILL.md` — policy and handoff for all flows.
- `skills/workspace-setup/SKILL.md` — workspace preparation.
- `skills/hosting-selection/SKILL.md` — authorized hosting selection, using the app's deployment profile; follow its Netlify reference when Netlify is selected.
- `skills/walletconnect-setup/SKILL.md` — when WalletConnect setup or handoff is relevant.

A direct immutable entry URL has the form `https://github.com/orbs-network/agent-skills/blob/<FULL_COMMIT_SHA>/skills/launch-policy/SKILL.md`; replace the path for each entry. Do not use a placeholder as a real pin. The application must supply its own exact reviewed pin and deployment profile. The shared policy does not override explicit user requirements, application security prerequisites or more restrictive agent permissions.

If remote access fails, use an already available copy only if its exact revision and integrity can be verified. Otherwise continue independent safe local work and report the missing shared revision as a blocker. Stop before sensitive hosting, authentication or deployment steps whose critical instructions are missing; do not improvise or silently use a different version. Resume once the pinned files are accessible.

## Release coordination

The new instructions must be committed, reviewed and made reachable on the official remote before either application or the portal pins them. Obtain the release commit with `git rev-parse HEAD` after that release, verify that the official remote serves that exact commit, and use the same SHA for all entries above in each compatible application release. Test a fresh agent session and keep older published revisions available for existing consumers.
