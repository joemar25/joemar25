# Text interaction and contact copying — December 23, 2026

Scope: owner-prioritized PORT-010 interaction correction and contact controls. No commit, push or deployment.

## Existing behavior and changes

Inspected the clean working tree, latest local commits (`9b47ba8`, `b7abcdc`), root layout, global CSS, contact/profile sources and smoke tests. The December 9 removal of global selection blocking was intentional; the owner now explicitly requests it restored. Refreshed Graphify (299 nodes / 567 edges) and queried RootLayout; read installed Next.js global CSS and client-component guides.

- Global standard/WebKit CSS disables text selection before hydration. A root client component cancels ordinary copy, cut and selection events, retaining input, textarea and contenteditable editing; listeners are removed on unmount and persist across route changes through the root layout.
- Owner explicitly approved publishing both supplied email addresses on Contact. Each has a mailto link and adjacent copy icon; LinkedIn/GitHub have URL copy buttons. Clipboard API writes are deliberate button actions, unaffected by ordinary copy-event blocking. Success and denial feedback are visible and announced through status regions.
- Updated the smoke contract to require both approved contact emails and all four copy controls while keeping unexpected email links off other routes. Public content remains public; these controls are interaction preferences, not confidentiality enforcement. Resume delivery stays gated.

## Design critique

Source review: copy buttons are siblings of links, have unique accessible labels, inherited focus outlines, 44px targets, existing theme colors, wrapping email links and non-shrinking icons. No layout-affecting wrapper was added around the site. Native field editing and keyboard navigation are preserved. Failure feedback avoids false success. The owner-requested selection restriction reduces visitors' ability to quote text; explicit contact copy controls preserve contact usability.

Browser runtime selected Chrome but attachment failed with “Browser attachment requires a network policy. Update the Codex desktop app to the latest version and retry.” No page, screenshot, viewport or rendered interaction was inspected. Source review completed; rendered desktop/mobile review pending.

## Verification

- `npm run lint` — passed.
- `npm test` — passed, 31/31.
- `npm run build` — passed, 27 pages.
- `npm run typecheck` — passed.
- `npm run build:check` — passed, 13 trace manifests / 2,046 references.
- `npm run docs:check` — passed, 66 Markdown files. `npm run format:check` reports existing formatting in unrelated `.impeccable/hook.cache.json`; left untouched. Focused Prettier checks of all changed maintained files passed. Framework-generated `next-env.d.ts` build-path changes restored after verification to avoid unrelated churn.
- `node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3181`; `$env:PORTFOLIO_TEST_ORIGIN='http://127.0.0.1:3181'; node tests/smoke.mjs` — passed all existing route/content checks and new contact email/copy-control assertions. Local server stopped after checks.
- Inline Node/TypeScript transpilation harness — passed copy/cut/selectstart cancellation for content elements and text nodes, input/contenteditable exceptions, listener cleanup, explicit Clipboard API success and denial feedback. This uses isolated DOM/hook doubles, not a browser or real system clipboard.

## Remaining acceptance

PORT-010 remains Partial: verify actual drag/double-click/keyboard/mobile selection blocking, all four copy buttons, field editing and desktop/mobile layout after browser attachment is available. Production deployment and live acceptance remain separate. Next task: PORT-010 rendered interaction acceptance; existing PORT-001 evidence blockers remain unchanged.
