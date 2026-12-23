# Resume switch, Contact redesign and About game — December 23, 2026

Scope: owner-requested PORT-009 access guard followed by PORT-010 presentation changes. Existing working-tree changes preserved, including concurrent security-header and retired-source maintenance. No commit, push, deployment, private PDF access or live provider delivery.

## Existing state and implementation

The ignored local environment already contained `resume_download=false`, but no application code read it. The resume page and Home/Contact/footer links remained accessible, and delivery routes checked only provider/PDF configuration. Reviewed affected routes, server boundary, tests, current local commits and working tree; refreshed Graphify (318 nodes / 631 edges) and read the installed Next.js notFound/client/global-style guides. The graph became stale after edits, so subsequent checks used source.

- A server-side switch accepts only `resume_download=true`. Missing, false or malformed values disable the feature. The page returns the existing not-found UI; request/download handlers return uncached 404s before provider/file work. `resumeConfig` also rejects disabled environments. Home, Contact and footer hide resume links. Query strings cannot enable the feature. `.env.example` and the [resume contract](../development/resume.md) document the exact switch; the actual local `.env` remains disabled.
- About uses a desktop text/game grid to fill the empty right column shown in the owner's screenshot. The sticky game becomes a normal block near the introduction on mobile and short viewports. Tic-tac-toe uses native keyboard-operable buttons, accessible cell labels, occupied/finished-move guards, a live result region, winning-cell highlights and a new-round action. The browser takes winning moves, blocks immediate losses and otherwise prefers center/corners. Play is untimed, with no external service or score storage.
- Contact replaces the narrow underlined list with a full-width split hero, original theme-based monogram artwork, two email cards, social cards with SVG icons and preserved explicit copy actions. The resume card is conditional. Email/social/copy actions remain separate controls. Responsive rules stack cards on narrow viewports; long emails can wrap. Removed the superseded global contact-list styles. Route styles live beside their pages.

## Design critique

Source review against the supplied screenshots and current themes: the new About column fills previously unused space without widening prose. Game controls are at least 56px, maintain focus after a move through aria-disabled guards, and have no timer. Contact uses a clear hero/card hierarchy, 44px email/copy/social targets, separate copy actions and the existing new-tab policy. Decorative artwork has no keyboard stops. New interaction motion respects reduced-motion preferences.

Computed source palette checks found Sage muted text on the visual panel background at 4.30:1. Changed small panel text to the ink token; large brand-colored headings/marks retain large-text contrast. Source calculations do not measure rendered pixels. Confirm all states in both themes during rendered review.

Browser attachment was retried for `/contact` and still failed with the desktop app network-policy error. No after-state screenshot, viewport, real pointer/touch/clipboard or keyboard interaction was inspected. Source review completed; rendered desktop/mobile review pending. The provided screenshots establish only the original layout.

## Verification

- `npm run lint` — passed.
- `npm test` — passed, 38/38. Added strict resume-switch/config denial checks and exhaustive reachable game-state checks, winning lines/draws, invalid/occupied/finished moves and browser win/block behavior. Existing delivery tests retain synthetic PDF/provider fixtures.
- `npm run build` — passed, 27 generated pages with current request-time layout/proxy.
- `npm run typecheck` — passed.
- `npm run build:check` — passed, 14 trace manifests / 2,252 references.
- Disabled production server: `set resume_download=false&& node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3181`; `set PORTFOLIO_TEST_ORIGIN=http://127.0.0.1:3181&& node tests/smoke.mjs` — passed full smoke suite, 404 page/request/download checks, absent resume links on every public route, query-override denials, new Contact/About markup and existing security/content checks.
- Enabled production server: `set resume_download=true&& node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3182`; `set PORTFOLIO_TEST_ORIGIN=http://127.0.0.1:3182&& set PORTFOLIO_TEST_RESUME_ENABLED=true&& node tests/smoke.mjs` — passed full suite; page 200 and resume links present, delivery endpoints remain 503 without complete live configuration. This verifies enabling the feature does not bypass delivery configuration. No emails sent. Both servers stopped after verification.
- The earlier full-smoke Referrer-Policy mismatch recorded in the [link review](2026-12-23-links-spacing-interactions.md) is resolved in the current concurrent security implementation; both current full-suite runs pass. This task does not claim authorship of that fix.
- `npm run docs:check` — passed, 69 Markdown files. Focused `npx prettier --check` across changed source/tests/current docs and `git diff --check` — passed. Repository-wide `npm run format:check` still reports unrelated `.impeccable/hook.cache.json` formatting; preserved that cache.

## Remaining acceptance

PORT-009's switch correction is locally verified; approved PDF, live provider setup/delivery and rendered form acceptance remain open. PORT-010's Contact/About implementation and isolated checks are complete; rendered desktop/mobile, both-theme contrast and interaction acceptance remain pending browser availability. Production deployment is separately authorized work. Next task: PORT-010 rendered review; continue PORT-009 live delivery only with owner-approved configuration/PDF.
