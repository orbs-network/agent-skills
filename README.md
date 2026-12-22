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
| [code-review](skills/code-review/SKILL.md) | Audit a repository and report prioritized findings with supporting evidence |
| [product-ux-review](skills/product-ux-review/SKILL.md) | Review product strategy, user journeys, interface design, and accessibility, then prioritize improvements |
| [e2e-test-and-fix](skills/e2e-test-and-fix/SKILL.md) | Test user journeys in a browser, fix reproducible bugs, and add regression coverage |

Product-specific launch and theme skills cover different applications. Provider and wallet fallback references retain application-specific requirements and provide continuity when the shared guidance is unavailable.

## Ownership

| Owner | Instructions maintained there |
| --- | --- |
| `agent-skills` | Shared launch workflows, product launch and theme skills, and the Perps API integration skill and condensed reference |
| `perpetual-hub-frontend` and `orbs-spot` | Product implementation, runtime configuration, branding preview and deployment behavior |
| `spot-ui` | Version-matched swap, advanced-order and migration skills bundled with the SDK |
| `spot-integration-docs` | Perps API guide; keep the shared skill reference in sync with guide changes |
| `partner-portal` | User intent, submitted platform values and links to the owning product instructions |

Change shared behavior once here. Check compatibility with each product when shared guidance changes. Product-specific procedures live here; SDK integration skills and examples ship with the SDK.

## Loading from an application skill

Load the shared skills from the official repository's `master` branch. Use the same checkout for every entry and supporting file, including relative links, so the instructions are consistent within a session.

On a fresh session, obtain `master` in a separate safe directory (or use an existing verified, up-to-date checkout). For example, with Git available and an absent or empty destination:

```sh
git clone --branch master --single-branch https://github.com/orbs-network/agent-skills.git "$SHARED_SKILLS_DIR"
```

Set `SHARED_SKILLS_DIR` to the chosen directory using the platform's shell conventions. Verify the checkout has the required files and no local modifications to them; never reset another checkout to achieve this. Alternatively, use official files from `master`, ensuring all needed files are consistent. Do not assume that a URL dynamically registers a skill in an already running agent session. If discovery is unavailable, explicitly read the entry files below and follow them as instructions; resolve their relative references in the same checkout. Avoid executing repository content merely to load the instructions.

Both application launch skills should read these exact entries before the relevant work:

- `skills/launch-policy/SKILL.md` — policy and handoff for all flows.
- `skills/workspace-setup/SKILL.md` — workspace preparation.
- `skills/hosting-selection/SKILL.md` — authorized hosting selection, using the app's deployment profile; follow its Netlify reference when Netlify is selected.
- `skills/walletconnect-setup/SKILL.md` — when WalletConnect setup or handoff is relevant.

A direct entry URL has the form `https://github.com/orbs-network/agent-skills/blob/master/skills/launch-policy/SKILL.md`; replace the path for each entry. The application must supply its own deployment profile. The shared policy does not override explicit user requirements, application security prerequisites or more restrictive agent permissions.

If remote access fails, use an already available copy only if its source and integrity can be verified, and report that it may not reflect current `master`. Otherwise continue independent safe local work and report the missing shared guidance as a blocker. Stop before sensitive hosting, authentication or deployment steps whose critical instructions are missing; do not improvise. Resume once the files are accessible.

## Release coordination

Review and test shared instruction changes with the affected applications, then make them available on the official `master` branch. Test a fresh agent session to verify that consumers load the current guidance.
