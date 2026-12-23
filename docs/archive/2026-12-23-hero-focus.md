# Hero supporting text — PORT-010 / PORT-004

The owner approved animating the supporting line while keeping the headline
steady, and stated a dream of working abroad. On December 23, inspected current
Home/CSS/profile source, local commits `07e3d13` and `36a4956`, and the working
tree; preserved existing wordmark, layout, CSS and backlog edits.

Home now cycles between enterprise applications, desktop/mobile tools and
reliable data synchronization, with five seconds per phrase and a gentle
fade/6px slide. CSS grid overlays reserve space for the longest wrapped phrase.
No client component, timer or dependency is needed. Screen readers receive the
full static description; reduced-motion visitors see the first phrase without
animation. The main heading stays fixed.

Location copy now reads “Based in the Philippines · Aspiring to work
internationally.” This records the owner's ambition without asserting overseas
employment, visa status, work authorization or immediate availability. Other
career verification under PORT-004 remains open.

## Design-critic pass

Source review completed; rendered desktop/mobile review pending. Supporting
text uses existing typography/theme tokens, reserves wrapping space and adds
no keyboard stops or repeated live announcements. The location line can wrap
naturally. Browser attachment again failed with the desktop app's network-policy
requirement before page inspection. No rendered pacing, theme, mobile or
reduced-motion acceptance is claimed. Continuous motion keeps the existing
owner requirement for no visible pause controls; all phrases are available as
static accessible text.

## Verification

- `npm run lint`: passed.
- `npm test`: passed, 47 tests.
- `npm run build`: passed.
- `npm run typecheck`: passed.
- `npm run build:check`: passed, 14 server trace manifests.
- `npm run format:check`: existing unrelated `.impeccable/hook.cache.json`
  warning; Home formatting corrected with `npx prettier --write app/page.tsx`.
- `npx prettier --check app/page.tsx app/globals.css docs/BACKLOG.md docs/archive/2026-12-23-hero-focus.md`:
  passed.
- `npm run docs:check`: passed, 80 Markdown files.
- `$env:PORTFOLIO_TEST_ORIGIN = 'http://127.0.0.1:3013'; node tests/smoke.mjs`:
  passed against a temporary production server with resume disabled, including
  Home, public routes, filters, assets, draft exclusions and security headers.

No commit, push or deployment. Next: PORT-010 rendered desktop/mobile acceptance
in both themes, including static reduced motion. See the
[authoritative backlog](../BACKLOG.md).
