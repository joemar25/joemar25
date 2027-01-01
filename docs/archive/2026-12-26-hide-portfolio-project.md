# Hide the portfolio's own case study — PORT-008

Verified complete for local publication exclusion, 2026-12-26. Broader PORT-008
source/history and rendered acceptance remain open in the [backlog](../BACKLOG.md).

Owner requested removal of Portfolio Engineering & Private Resume Delivery from
the showcase because it describes this website itself. Previously published as
`portfolio-engineering`; changed its existing Markdown to `published: false` and
added YAML comments explaining the decision and retention for future reuse.
Commented out its two engineering-area memberships. Content, artwork and application
code remain available locally; there is no replacement route or special fallback.
The normal unpublished-content boundary excludes its card, plain-view entry and
detail route. No fixing commit or PR exists yet; unrelated edits were preserved.

The production smoke test used this project as its gallery fixture. It now checks
the published courier operations page and its architecture illustration instead,
retaining media-response and social metadata coverage. The existing draft-route
loop checks the hidden portfolio route returns 404.

Checks: `npm run lint`, `npm test` (79 passed), `npm run build` and
`npm run typecheck` passed. Build retains the existing missing `metadataBase`
warning. Scoped `npx prettier --check content/projects/portfolio-engineering.md
lib/project-areas.mjs tests/smoke.mjs` passed.

`$env:PORTFOLIO_TEST_ORIGIN = 'http://127.0.0.1:3100'; node tests/smoke.mjs`
passed against `node node_modules/next/dist/bin/next start --port 3100`, including
the hidden route's 404, 20 catalog cards and all filters. `npm run docs:check`
passed (92 Markdown files), as did scoped Prettier checks for the tracker/archive
and `git -c safe.directory='<repository>' diff --check`. `npm run format:check`
still flags only the two pre-existing untracked `.impeccable` JSON files.

Design-critic source review: remaining project order, publication filtering and
shared presentation remain consistent. Source review completed; rendered
desktop/mobile review pending because browser access was unavailable in this
session. This local publication exclusion is verified separately from visual
acceptance. Next task: PORT-008 source/history acceptance; PORT-010 rendered review
remains independently pending. Retained assets are still publicly addressable;
the request removes the showcase entry and does not make this repository private.
