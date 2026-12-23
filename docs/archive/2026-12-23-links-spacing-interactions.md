# External links, panel spacing and interaction feedback — December 23, 2026

Scope: owner-prioritized PORT-010 follow-up to [contact and copy controls](2026-12-23-contact-copy-controls.md). Earlier working-tree edits preserved. No commit, push or deployment.

## Findings and changes

- The supplied Alis Go screenshot shows the technology and demo borders touching. Source confirms neither shared panel had an explicit outer gap. Direct project facts, demo notes, results and media panels now have 24px vertical margins across project detail pages.
- External HTTP(S) and protocol-relative links now use ResourceLink, opening a new tab with `noopener noreferrer` and a screen-reader announcement. Applied to contact/footer/about/resume, demo/source/evidence, media/embed links and Markdown on both project and engineering detail pages. Internal routes, fragments and mailto links retain native behavior. The production smoke test checks every rendered anchor on successful public routes.
- Technology chips lift and their icons tilt/scale on hover; hero technology icons respond to hover. Copy/button controls have lift/press feedback, and theme swatches respond to hover and keyboard focus. Existing colors and focus outlines retained; hover chip text uses the established ink/accent pair. All added transforms/transitions are scoped to no-preference motion; hover effects require a hover-capable pointer. Decorative technology icons do not acquire misleading button semantics.

## Review and acceptance

Used portfolio-maintainer, Graphify and design-critic procedures; refreshed the local graph (305 nodes / 580 edges), inspected ProjectMedia consumers, installed Next.js Link/global CSS guides, affected source, tests and recent commits. Performed a separate source design review: links retain their destinations and accessible names with new-tab announcements, spacing is shared and remains bounded by existing responsive styles, copy controls retain labels and 44px targets, and motion avoids changing layout or adding keyboard stops to decorative content.

Browser attachment was retried and still failed with the desktop app network-policy error. The owner's screenshot is evidence of the original spacing issue, not a verified after-state. Source review completed; rendered desktop/mobile review pending.

Other concurrent working-tree changes appeared during verification, including security headers/proxy and retired-source cleanup. Preserved those changes; this task does not claim implementation or review of them.

## Verification

- `npm run lint` — passed.
- `npm test` — passed, 34/34 current tests, including concurrently added security-header tests.
- `npm run build` — passed after final CSS edits; 27 pages generated, current working tree includes a proxy and request-time root layout.
- Initial `npm run docs:check` — passed, 66 Markdown files before this archive. Repository `npm run format:check` reports unrelated `.impeccable/hook.cache.json` formatting; preserved that cache.
- `npm run typecheck` and `npm run build:check` — passed; 14 current trace manifests / 2,151 references.
- `set PORTFOLIO_TEST_ORIGIN=http://127.0.0.1:3181&& node tests/smoke.mjs` (cmd.exe, against the local production server) — all public/draft route checks and the new per-anchor external/new-tab and internal/email native-navigation assertions passed. Full run then failed the concurrently added resume-download Referrer-Policy assertion: actual `strict-origin-when-cross-origin`, expected `no-referrer`. No unrelated security-header implementation changed for this UI task; full-suite acceptance remains open. Server stopped after verification.
- Focused `npx prettier --check` on changed components/routes/styles/tests/backlog/decisions — passed. Final `npm run docs:check` — passed, 68 current maintained Markdown files. `git diff --check` — passed.

Next task: PORT-010 rendered desktop/mobile spacing, external-link opening and reduced-motion/hover/focus acceptance. Live deployment remains separate.
