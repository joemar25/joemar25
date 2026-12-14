# PORT-009/PORT-010 — Modern Web Guidance review

2026-12-14. Owner asked to apply the globally installed Modern Web Guidance skill to this site. No commit, push or deployment was created. PORT-009 and PORT-010 remain Partial in the [authoritative backlog](../BACKLOG.md).

## Scan

`npx -y modern-web-guidance@latest legacy-scan app components lib --json`: 0 findings across 35 files (52 rules, 38 guides; about 20% of the guidance catalog). Source review of the theme selector, navigation, neon cursor, page motion, layout and project media found keyboard handling, reduced-motion handling, `color-scheme`, `::selection` and media loading already in line with the guidance; they were not changed.

## Changes

- Resume form (`components/resume-form.tsx`): email and consent fields show visible error text only after interaction, using `:user-invalid` (Baseline widely available, no fallback needed). `aria-invalid` starts `false` and follows the visible state; the error is added to `aria-describedby` only while shown; one delayed polite live region announces an error when a field is left. Guides: `validate-input-after-interaction`, `accessible-error-announcement`.
- Theme CSS (`app/globals.css`): `accent-color: var(--brand)` themes native controls such as the consent checkbox; new `--error` colour per theme (`#a8322a` on Sage paper, `#ffb4ab` on Vice paper); `.visually-hidden` utility. Guide: `browser-ui-theming`.

## Verification

- `npm run format:check`, `npm run docs:check`, `npm run lint`, `npm run typecheck`: passed.
- `npm test`: 31/31 passed. `npm run build` and `npm run build:check`: passed.
- Rendered (Chrome, local production server, desktop width): the live resume form is not rendered without private Turnstile/PDF configuration, so the same markup and classes were injected into `/resume`. Real typing showed no error on load, the error after leaving an invalid email, and no error once corrected, in both Vice and Sage; computed `accent-color` matched each theme's brand colour.
- Not checked: the React `aria-invalid`/announcement wiring in a configured form, screen-reader output, mobile width, and measured contrast ratios. These remain with PORT-009 rendered acceptance.
