# Technology stack motion — PORT-010

The owner requested more animation in the homepage technology graphic. The clean
working tree, current component/styles and local commit `50e4e79` were inspected.
Rotating orbits, floating cards and six-second stack cycling already existed.
Graphify was stale; navigation used direct source inspection.

Added short illuminated orbit arcs, a slow ambient glow, staggered card tilts and
outward signal rings, plus a soft status-dot halo. All changes are CSS in
`app/globals.css`; no client script or dependency was added. Existing technology
labels, cycling and layout remain supported.

## Design-critic review

Source review completed; rendered desktop/mobile review pending. Browser skill
setup selected Chrome, but attachment failed with the app's network-policy
requirement. No screenshot, viewport, theme interaction or rendered motion
acceptance is claimed.

Follow-up acceptance attempt on December 23: inspected the updated working tree
and preserved the concurrent link-icon changes. Browser tab listing returned an
empty list, but the next browser session action again failed with "Browser
attachment requires a network policy. Update the Codex desktop app to the latest
version and retry." The documented troubleshooting offered no recovery for this
policy requirement. Desktop/mobile, both-theme and reduced-motion acceptance
remain blocked until browser attachment works; no additional application changes
or repeated application tests were needed for this attempt.

The source review checked label readability, decorative layering, mobile sizing,
pointer behavior and reduced motion. Effects use existing theme tokens and stay
behind labels or outside card edges. Added pseudo-elements do not intercept
pointer input. New motion is enabled only with no reduced-motion preference;
explicit pseudo-element overrides supplement the existing reduced-motion rule.
No controls or keyboard stops were added. Remaining acceptance: assess pacing,
card clearance and readability at desktop/mobile sizes in Vice and Sage, and
verify the static reduced-motion view in a browser.

## Verification

- `npm run lint`: passed.
- `npm test`: 47/47 passed.
- `npm run build`: passed.
- `npm run typecheck`: passed.
- `npm run build:check`: passed, 14 server trace manifests checked.
- `npm run docs:check`: passed, 76 Markdown files checked.
- `npm run format:check`: blocked only by the existing unrelated
  `.impeccable/hook.cache.json` formatting warning; changed files pass the focused
  Prettier check below.
- `npx prettier --check app/globals.css docs/BACKLOG.md docs/archive/2026-12-23-stack-motion.md`:
  passed.
- `git diff --check` (with command-scoped safe-directory override): passed.

Implementation is complete; visual acceptance remains Partial under PORT-010.
No commit, push or deployment was made. Next task: PORT-010 rendered acceptance,
including the existing drag-scroll and other unresolved UI checks.
