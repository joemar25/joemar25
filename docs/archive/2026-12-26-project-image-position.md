# Project card image positioning — PORT-010

Status: Partial. Verified 2026-12-26 against local source and automated checks;
browser warning clearance and rendered desktop/mobile acceptance remain pending.

The owner reported Next.js `fill` parent-position warnings for the four company
case-study covers. `ProjectCard` already had a positioned 8:5 `.project-art`
container, but its intervening `<picture>` was static. Installed Next.js image
documentation requires a positioned immediate parent. Recent commit `aa792e8`
established the artwork aspect ratio; the fix preserves it and the narrow sources.

Added a scoped `.project-art > picture` rule with block display, absolute
positioning and zero insets. The wrapper now fills the existing artwork box and
provides a positioned containing block for its `Image fill` child. No content,
navigation, focus order, image selection or crop rules changed. No fixing commit
or PR exists yet. Existing link-preview edits were preserved.

Verification:

- `npm run lint`: passed.
- `npm test`: passed, 79 tests.
- `npm run build`: passed; missing production `metadataBase` warning remains.
- `npm run typecheck`: passed.
- `npm run docs:check`: passed, 89 Markdown files.
- `npm run format:check`: failed only on pre-existing untracked
  `.impeccable/config.json` and `.impeccable/hook.cache.json`; left untouched.
- `npx prettier --check app/globals.css docs/BACKLOG.md` and
  `npx prettier --check --ignore-path .gitignore docs/archive/2026-12-26-project-image-position.md`:
  passed for all changed files.
- `git -c safe.directory='<repository>' diff --check`: passed.

Design-critic source pass: checked the shared card, desktop/mobile artwork sizing,
overflow clipping, decorative image semantics and narrow image selection. The
wrapper's bounds now match the existing art container without affecting card flow.
Source review completed; rendered desktop/mobile review pending. Browser connection
returned `No browser is available`; a troubleshooting call could not access the
runtime (`agent is not defined`). No screenshots or console clearance are claimed.
Graphify status reported a stale graph; exact source and local commits were used.

Acceptance: on Home and Projects, verify all four images load within their cards
at desktop/mobile widths, narrow sources still switch, and a fresh browser load
has no `fill` parent-position warnings. Next task remains PORT-010 rendered review;
other existing acceptance remains in the [authoritative backlog](../BACKLOG.md).
