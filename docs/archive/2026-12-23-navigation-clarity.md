# PORT-010 — Navigation and link clarity

Scope: owner-approved fixes for every finding in the December 23 navigation critique. No commit, push or deployment.

## Changes

- Pages use one name each: Projects, About, Writing, Contact. The `/engineering` route is unchanged so existing links keep working.
- `↗` now marks external links only. Text links are underlined at rest.
- Filters show counts and hide empty areas. A new Automation & academic area covers the four previously unfiled projects.
- Project pages have a back link, demo and source buttons directly under the summary, and a plain-language demo status.
- About shows the biography before the game on narrow screens.
- Contact emails are labelled primary and backup; Contact shows its current state in the header. The theme control reads Theme. The 404 page links to Projects and Contact.
- The global text-selection and copy restriction was removed in this review. The owner's subsequent screenshot feedback restored it; see [drag scrolling and text interaction](2026-12-23-drag-scroll.md) for the current behavior.

## Verification

- Lint, typecheck, production build, trace check, documentation check and 42 unit tests passed. `tests/navigation.test.mjs` covers filter membership and empty areas.
- `tests/smoke.mjs` passed against a production server on port 3187 with resume delivery disabled. It now asserts that `↗` never appears in an internal link, only populated areas are linked, and Contact shows its current state. Resume-enabled mode was not rerun.
- `format:check` reports only the existing, unrelated `.impeccable/hook.cache.json`.
- Rendered review in the Vice theme at 1440, 390 and 320 px, first viewport: Home, Projects, a project page, Writing, About, Contact and 404. Not every combination was inspected by eye. A split underline before arrows was found and fixed with CSS after the smoke run, then rechecked on the development server.

## Remaining acceptance

PORT-010 remains Partial: Sage theme, keyboard/focus, copy buttons, game interaction and full-page scroll review. The owner should confirm which email is primary.
