# PORT-010 — Engineering area navigation

The owner requested working links for the four homepage engineering labels. Previously these were plain spans and the project catalog had no area filters. Existing migration and motion edits were preserved; no commit or deployment was made.

Implemented native Next links to `/projects?area=…`, shared curated area membership, category navigation with a selected state, published-result counts, and an empty state with an All work recovery link. Mobile currently has no published entries. Curated membership describes existing public overviews; it does not authorize publishing private case studies. Detail routes and disclosure controls remain intact. The catalog now renders at request time for query filters.

Verification on 2026-12-09:

- `npm run graph:status` reported stale; `npm run graph:build` succeeded, then `node scripts/graphify.mjs query Home` traced home/catalog/content dependencies before editing.
- `npm run lint`: passed.
- `npm test`: 31 passed, zero failed.
- `npm run build`: passed, including TypeScript and production route generation.
- `npm run typecheck`: passed.
- `npm run format:check`: passed; changed smoke assertions were subsequently formatted again.
- Final `npm run docs:check` and `npm run format:check`: passed after the tracker/evidence update (58 Markdown files checked).
- Production server: `node node_modules/next/dist/bin/next start --port 3187`. `$env:PORTFOLIO_TEST_ORIGIN='http://127.0.0.1:3187'; node tests/smoke.mjs`: passed all existing checks plus four homepage destinations, exact filtered card visibility, selected filters, empty results, unknown/repeated queries, and draft exclusion. Initial assertion mistakes (object identity and URL regex escaping/attribute order) were corrected before the passing run.

Separate design-critic source pass: semantic navigation and native keyboard links replace inert text; existing focus outlines remain; links have 44px minimum height, underlines, and mobile wrapping. Filter pills wrap and selected text uses the existing paired theme colors. No new animation is introduced. Browser connection failed with a network-policy requirement; no rendered interaction, screenshot, desktop/mobile overflow, or keyboard-focus observation is claimed.

Source review completed; rendered desktop/mobile review pending. PORT-010 remains Partial; next action is its rendered interaction/motion and launch review. PORT-001 disclosure blockers remain independent.
