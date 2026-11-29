# Shared partner launch skills

These skills are shared workflow guidance. The application launch or integration skill owns product configuration, security requirements, build, verification and activation. Existing `netlify-hosting` and `walletconnect-setup` entry paths remain supported.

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
- `skills/hosting-selection/SKILL.md` — authorized hosting selection, using the app's deployment profile.
- `skills/netlify-hosting/SKILL.md` — when Netlify is selected.
- `skills/walletconnect-setup/SKILL.md` — when WalletConnect setup or handoff is relevant.

A direct immutable entry URL has the form `https://github.com/orbs-network/agent-skills/blob/<FULL_COMMIT_SHA>/skills/launch-policy/SKILL.md`; replace the path for each entry. Do not use a placeholder as a real pin. The application must supply its own exact reviewed pin and deployment profile. The shared policy does not override explicit user requirements, application security prerequisites or more restrictive agent permissions.

If remote access fails, use an already available copy only if its exact revision and integrity can be verified. Otherwise continue independent safe local work and report the missing shared revision as a blocker. Stop before sensitive hosting, authentication or deployment steps whose critical instructions are missing; do not improvise or silently use a different version. Resume once the pinned files are accessible.

## Release coordination

The new instructions must be committed, reviewed and made reachable on the official remote before either application or the portal pins them. Obtain the release commit with `git rev-parse HEAD` after that release, verify that the official remote serves that exact commit, and use the same SHA for all entries above in each compatible application release. No pre-existing commit contains these uncommitted changes. Test a fresh agent session and keep older published revisions available for existing consumers.
