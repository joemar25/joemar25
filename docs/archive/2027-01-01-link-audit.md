# Production link audit — January 1, 2027

Task: [PORT-010](../BACKLOG.md). The owner prioritized dead-link checks within the existing launch task. No deployment, remote edits or account changes were made. No fixing commit or PR exists yet.

## Outcome and implementation

Existing smoke checks validated selected route responses and external-link attributes; documentation checks validated local Markdown file/route references. Neither crawled all rendered destinations, source sets or CSS assets. Published project links, pinned source references, README images and contact/profile destinations were inspected against the current implementation and recent local commits.

Added `scripts/check-links.mjs`, `npm run links:check` and `npm run links:external`. The crawler checks reachable production HTML links, query filters, local fragment IDs, scripts, styles, source sets, media and CSS `url()` dependencies. It deduplicates destinations, uses timed GET requests, follows redirects and reports source URLs. External mode also includes profile README URLs. HTTP 404/410 are broken; blocked requests, other unsuccessful responses and timeouts remain unverified and exit unsuccessfully. CI runs the local crawl after build/type checks; variable external services stay outside CI.

No confirmed dead public destination was found, so no existing link was removed or replaced. Animal Guesser initially timed out, then returned HTTP 200 at `/home` after a redirect; a slow free-host wake-up is not evidence of a dead link.

## Verification

- `npm run build`: passed. Existing warning: no `metadataBase`, so social-image URLs default to `http://localhost:3000`.
- `node tests/smoke.mjs`: passed against the local production server with resume delivery disabled. Intentionally disabled resume routes and unknown/draft routes correctly returned 404 and are not linked from public pages.
- `npm run links:check`: passed; 264 local URLs, including assets and query variants, no issues.
- `npm run links:external`: 301 total URLs: 264 local and 37 external. All local URLs and 36 external destinations returned 200. LinkedIn returned HTTP 999; the audit exits 1 for that unverified destination. This does not establish that the profile is missing.
- `node --test tests/links.test.mjs`: three tests passed, covering recursive/query/fragment discovery, CSS and optimized assets, deduplication, extraction from the README, 404/410, blocked external requests, timeouts and redirects outside the site.
- `npm run lint` and `npm test`: passed; 82 tests total at this verification point.
- `npm run typecheck`, `npm run build:check` and `npm run profile:check`: passed. Build trace covered 21 server manifests / 4173 references without private paths.
- `npm run docs:check`: passed (95 Markdown files). Focused `npx prettier --check scripts/check-links.mjs tests/links.test.mjs package.json .github/workflows/ci.yml docs/BACKLOG.md docs/development/setup.md`: passed.
- `npm run format:check`: failed on 17 unrelated existing/concurrent files (including page/style, profile, test and `.impeccable` files). Audit files pass focused formatting; broad formatting remains a launch/CI blocker and was not applied over concurrent work.
- Graphify was stale, refreshed successfully (649 nodes, 1513 edges), then became stale as concurrent source edits continued. Direct source inspection remained authoritative.

## Limits and next action

LinkedIn needs a normal-browser/manual check; the automated response is not acceptance. Email delivery, external application behavior, external fragment targets, JavaScript-only navigation/lazy assets and rendered desktop/mobile appearance were not verified. Documentation heading anchors are outside the existing documentation checker. This audit is not a complete production-readiness verdict.

The production domain is not established in site metadata. Configure the approved canonical origin and recheck absolute social-image URLs as part of PORT-010; sitemap/robots, hosting and rendered acceptance remain in that active task. Do not invent a public domain. Resume live-delivery acceptance remains PORT-009.

This change only adds audit tooling, CI and documentation; rendered design-critic review is not applicable. Concurrent journal/source edits were preserved and are outside this change.

Next task: PORT-010 — canonical origin/social metadata and manual LinkedIn verification; preserve the remaining launch acceptance criteria.

## Retained earlier PORT-010 implementation evidence

The following previously occupied the active task row. Its linked topic archives retain dated results; unfinished visual and launch acceptance remains in the active row.

[Selected Projects layout](2026-12-26-selected-project-layout.md): larger horizontal rows, quiet stack labels and explicit project links; source review and 79 tests/lint/build/types pass, owner/rendered acceptance pending. [Project image parent positioning](2026-12-26-project-image-position.md): positioned picture wrapper implemented; 79 tests, lint/build/types pass; browser warning clearance and desktop/mobile review pending. [Downward swings and water tether](2026-12-26-link-peek-downward.md): viewport-bounded dodges, rounded-outline attachment (header gap fixed), theme-matched water/droplets and live reduced-motion reset; 76 tests, lint/build/types and source/geometry review pass; rendered acceptance pending. [Neon cursor motion](2026-12-26-neon-cursor-motion.md): rotating pink/cyan border; 72 tests, lint/build/types pass; rendered acceptance pending. [Full tic-tac-toe](2026-12-25-tic-tac-toe.md): two computer levels and two-player mode; real phone review pending. [Plain view](2026-12-24-plain-view.md): one-page summary at `/plain`; phone review pending. [Game picker](2026-12-24-play-page.md): Snake, 2048, Neon Drift and tic-tac-toe on `/play`; tests, build and production smoke pass; real phone/touch review pending. [Contextual icons](2026-12-23-contextual-icons.md): Contact envelope, About game grid and Writing pencil/typography replace decorative asterisks; 48 tests/lint/build pass, rendered review pending. [Hero supporting text](2026-12-23-hero-focus.md): three cycling phrases, static reduced motion and owner-stated international ambition; rendered review pending. [About footer spacing](2026-12-23-about-footer-spacing.md): 64px desktop/40px mobile clearance; 47 tests, lint/build/types pass, rendered review pending. [Stack motion](2026-12-23-stack-motion.md): illuminated orbit arcs, ambient glow, staggered card tilt/signal rings and status halo; reduced-motion safeguards. [Playful wordmark](2026-12-23-wordmark-motion.md) and [animated link icons](2026-12-23-link-icons.md) added and desktop-reviewed; mobile pending. Existing [drag scrolling](2026-12-23-drag-scroll.md), [navigation](2026-12-23-navigation-clarity.md) and [journal](2026-12-23-engineering-journal.md) evidence retained. Browser attachment network policy blocks rendered acceptance

