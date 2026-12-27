# Orbs agent skills

One whitelabel checkout serves Spot, Perps or both at one URL. The partner portal
supplies the launch brief. The app owns its environment contract and runtime.
Use a single public `NEXT_DEX_ID` and a stable, separate deployment `APP_ID`.

## Partner sites

| Skill | When to use it |
| --- | --- |
| [whitelabel-launch](skills/whitelabel-launch/SKILL.md) | Brand, preview and launch a new site with either or both products |
| [add-spot](skills/add-spot/SKILL.md) | Enable Spot, choose its theme and redeploy the same site |
| [add-perps](skills/add-perps/SKILL.md) | Enable Perps, choose its theme and redeploy the same site |
| [whitelabel-theme](skills/whitelabel-theme/SKILL.md) | Change shared branding or a single product's palette |
| [whitelabel-update](skills/whitelabel-update/SKILL.md) | Bring public template updates into a customized site and optionally redeploy |
| [hosting-selection](skills/hosting-selection/SKILL.md) | Choose compatible hosting and configure Netlify |
| [walletconnect-setup](skills/walletconnect-setup/SKILL.md) | Configure or hand off wallet pairing |

[Launch policy](skills/whitelabel-launch/references/launch-policy.md) and
[workspace setup](skills/whitelabel-launch/references/workspace-setup.md) live
with the launch skill. Keep both products on the same checkout and hosting project.

## Direct integrations

| Skill | When to use it |
| --- | --- |
| [perpetual-hub-api-integration](skills/perpetual-hub-api-integration/SKILL.md) | Integrate the Perps API into an existing app or server |
| [spot-api-integration](skills/spot-api-integration/SKILL.md) | Integrate Spot advanced orders without the SDK |

Version-matched swap, advanced order and migration skills ship with the Spot SDK.
Keep the condensed Perps API reference aligned with the integration guide.

## Engineering

| Skill | When to use it |
| --- | --- |
| [whitelabel-sync](skills/whitelabel-sync/SKILL.md) | Internally port public frontend fixes from perpetual-hub into the whitelabel template |
| [code-review](skills/code-review/SKILL.md) | Audit a repository and prioritize findings |
| [product-ux-review](skills/product-ux-review/SKILL.md) | Review product strategy, journeys and interface design |
| [e2e-test-and-fix](skills/e2e-test-and-fix/SKILL.md) | Reproduce browser bugs, fix them and add regression coverage |

## Loading and release

Read the selected SKILL.md and linked files from one verified revision of
[agent-skills](https://github.com/orbs-network/agent-skills/tree/master/skills).
A URL in a prompt does not install a skill. Resolve relative references from
the file containing the link. Preserve existing checkouts and local changes.

Before distributing portal prompts, verify the whitelabel source and matching
skills are accessible from a fresh session. Standalone templates can continue
using the [previous catalog](https://github.com/orbs-network/agent-skills/tree/f6c45ebb78df1950e0482f66af046113551cd8f9/skills).
