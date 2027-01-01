# Selected Projects layout — PORT-010

Status: Partial. Last verified 2026-12-26: source design-critic pass and automated
checks. Owner requested a better Selected Projects UI. Rendered acceptance remains
pending because the browser connection returned `No browser is available`.

Before: Home reused the catalog's equal-sized cards, placing diagrams above small
titles, summaries and bordered technology badges. Local commit `aa792e8` already
provided responsive 8:5 artwork; the preceding image-position fix remains intact.

Changed Home to a vertical set of horizontal project rows. Each row pairs existing
artwork with a larger title, a readable summary, quieter technology labels and an
explicit internal Explore project link cue. Dividers separate the work. Below
701px rows stack into a single column; the section heading can wrap without
squeezing its link. The catalog keeps its card layout. `ProjectCard` accepts a
presentation option rather than duplicating content or markup. Existing published
content and project order remain authoritative. No new professional claims.

Checks:

- `npm run lint`: passed.
- `npm test`: 79 passed.
- `npm run build`: passed; existing production `metadataBase` warning remains.
- `npm run typecheck`: passed.
- `$env:PORTFOLIO_TEST_ORIGIN = 'http://127.0.0.1:3100'; node tests/smoke.mjs`:
  passed against `node node_modules/next/dist/bin/next start --port 3100`.
  Updated the existing featured-card count assertion to recognize additional CSS
  class tokens; the original exact-class assertion failed after adding the row
  class. All route, publication, filter, media and security checks then passed.
- `npm run docs:check`: passed, 91 Markdown files.
- `npm run format:check`: failed only on the existing untracked
  `.impeccable/config.json` and `.impeccable/hook.cache.json`, left untouched.
  Scoped Prettier checks passed for changed app files, tracker and this archive.
- `git -c safe.directory='<repository>' diff --check`: passed.

Design-critic source review: evaluated hierarchy, mobile layout, wrapping,
decorative artwork, heading/link semantics, focus behavior and both themes' shared
color tokens. The full row is one native link with no nested controls; project
titles distinguish its destination. Internal links use a right arrow. No new
motion or hover-only information. Source review completed; rendered desktop/mobile
review pending. No screenshots, measured contrast or browser interactions claimed.

Next: PORT-010 owner/rendered review of Home at wide desktop and narrow phone sizes,
including image readability, spacing, focus and both themes. Implementation is
local and uncommitted; no fixing PR exists. Other pre-existing edits preserved.
See the [authoritative backlog](../BACKLOG.md).
