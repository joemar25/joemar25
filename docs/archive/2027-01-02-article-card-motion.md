# PORT-010 — Article card motion

Owner prioritized the Writing card motion shown in the supplied screenshot. Scope: all shared article cards, including featured cards and related articles. Existing image-viewer edits were preserved. No commit or PR created.

## Findings and change

Source review found the entire full-width illustration rotated by six degrees on hover, carrying its absolutely positioned plus toward the metadata row. The internal navigation arrow also moved diagonally despite pointing horizontally.

The first adjustment bounded the glyphs and eased their motion; the owner reported that the result still looked unnatural. That approach is superseded by the current design: no floating plus, dashed circle, text glyph or independent illustration movement. Consistent line illustrations represent engineering flow, reading, interface design and life/family; the compact illustration area reduces empty space. Cards lift two pixels and action arrows move three pixels horizontally with 240ms easing. Reduced-motion users receive static cards; native link semantics, focus styling, copy and destinations remain intact. No dependencies or continuous animation added.

## Verification and design critic

- `npm run graph:build` passed; scoped `node scripts/graphify.mjs query ArticleCard` confirmed listing and related-article consumers before editing.
- `npm run lint` passed.
- `npm test` passed: 82 tests.
- `npm run build` passed; existing missing canonical-origin/metadataBase warning remains tracked in PORT-010.
- `npx prettier --check components/article-card.tsx app/engineering/styles.css docs/BACKLOG.md docs/archive/2027-01-02-article-card-motion.md` passed.
- `npm run docs:check` passed.
- `npm run typecheck` passed; `git diff --check` passed (line-ending warnings only).
- `npm run format:check` reported 20 unrelated files; these were left unchanged.

Source critic reviewed illustration bounds, metadata clearance, text hierarchy, shared featured/related variants, both theme variables, keyboard link behavior and reduced-motion gating. Source finding: floating decorations and unrelated font symbols competed with article titles and resembled controls/loading indicators. Current fix removes those elements, uses consistent SVG strokes and keeps illustrations static while the card responds as a single surface. Illustrations are hidden from assistive technology, introduce no tab stops and use bounded responsive sizes. Typography and destinations remain intact. Owner visual acceptance remains open.

Source review completed; rendered desktop/mobile review pending. Browser runtime returned `No browser is available`; troubleshooting discovery returned an empty list. Neither desktop/mobile viewports nor animated hover, rapid enter/leave, keyboard focus or real-device behavior could be visually verified. Automated checks do not establish perceived smoothness.

Next: PORT-010 rendered review of Writing listing and related cards at wide desktop/narrow mobile widths, in both themes and with reduced motion; remaining canonical-origin/link and site-wide interaction acceptance stays in the authoritative backlog.
