# PORT-013 — A new year, a new reason

## Scope and outcome

The owner asked to include personal life in Writing and supplied the baby's birth date, January 1, 2027, and renewed motivation alongside his wife. Three software/practice reflections already existed. Added a short owner-based entry, **A new year, a new reason**, under **Life and family**; updated the Writing introduction and description/Open Graph metadata to include personal life. The existing loader supplies its card, topic filter, detail route and plain-view listing. The birth date appears in the prose; no new date field or ordering mechanism was needed. No names, gender, medical details or other family facts were invented.

Existing PORT-013 remains Partial: this editorial addition is implemented and locally verified; rendered acceptance and future approved professional topics remain open. No commit, push or deployment was made. The initial untracked link-check script and concurrent changes to CI, package scripts and setup documentation were preserved.

## Verification — 2027-01-01

- Inspected working tree, affected content/routes/tests and recent local commits before editing. Git used a command-scoped `safe.directory` for this workspace; no global configuration changed.
- `npm run graph:status` — stale graph; used direct source inspection, with no graph-backed claims.
- `npm run lint` — passed.
- `npm test` — passed, 82/82.
- `npm run build` — passed, 41 pages generated; existing missing-production-domain `metadataBase` warning remains under launch acceptance.
- `npm run typecheck` — passed.
- `npm run build:check` — passed, 21 manifests / 4,173 file references.
- `node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3187`, then `$env:PORTFOLIO_TEST_ORIGIN='http://127.0.0.1:3187'; node tests/smoke.mjs` — passed, including the new article response, four journal entries, sharing metadata, topic filters and plain view. Resume remained disabled; no delivery occurred.
- `npm run format:check` — failed on 17 existing files outside this change; those files were left untouched. Focused formatting checks cover the changed files.
- `npx prettier --check app/engineering/page.tsx content/articles/a-new-year-a-new-reason.md tests/smoke.mjs docs/architecture/decisions.md docs/BACKLOG.md docs/archive/2027-01-01-family-journal.md` — passed. `git diff --check` — passed.
- `npm run docs:check` — initially passed (93 Markdown files); final run reported 16 broken relative links in the concurrently created `docs/archive/2027-01-01-link-audit.md`. No errors named this change's files; unrelated concurrent work was preserved.

## Design-critic source review

Reviewed article prose, card, topic links, detail page and responsive styles separately after implementation. The short title, summary and paragraphs use existing semantic headings, linked cards and bounded prose. Topic controls wrap, cards become one column below 700px, and motion remains behind existing reduced-motion rules. No new layout, controls or styles were introduced. The revised introduction now matches the journal's expanded subject matter. No actionable source findings remain in scope.

Browser connection failed with the desktop app network-policy requirement before navigation or viewport review. Source review completed; rendered desktop/mobile review pending. No screenshots, measured overflow, contrast or keyboard interaction results are claimed.

Next task: PORT-010 rendered desktop/mobile acceptance; PORT-013 remains the authoritative editorial task in the [backlog](../BACKLOG.md).
