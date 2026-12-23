# Contextual portfolio icons — PORT-010

The owner highlighted the Contact asterisk and requested less generic, AI-like
visual styling throughout. Source inspection found the same asterisk in four
places; this change replaces all four with details tied to their content.

- Contact: reuse the existing outline envelope instead of the asterisk. Size it
  explicitly at 42px desktop and 32px mobile. Replace the quarter-turn hover with
  a small lift and tilt, under the existing reduced-motion guard.
- About: a small SVG tic-tac-toe grid matches the playable board.
- Writing: an outline pencil marks the principles panel, and `Aa` marks the
  user-experience article card.

Existing themes, monogram, copy, contact actions and game behavior are retained.
No image-generation service, dependency or provenance claim was added. This is a
visual preference change, not evidence about how any prior asset was produced.
The pre-existing `next-env.d.ts` working-tree edit was preserved. Relevant local
commit inspected: `f5ee8f6` (latest UI changes). No fixing commit made.

## Design-critic review

Source review completed; rendered desktop/mobile review pending. Decorative
SVGs are hidden from assistive technology and add no keyboard stops. Envelope
colors use the existing theme token; hover motion remains preference-gated.
The symbols now relate to the adjacent content rather than repeating the same
asterisk. Mobile clearance, hover appearance and both themes still need rendered
acceptance. Chrome attachment failed with “Browser attachment requires a network
policy”; the documented troubleshooting path provided no applicable recovery.

## Verification

- `npm run lint`: passed.
- `npm test`: all 48 tests passed.
- `npm run build`: passed, including TypeScript and route generation.
- `npm run typecheck`: passed.
- `npm run docs:check`: passed, 81 Markdown files.
- `npx prettier --check docs/BACKLOG.md docs/archive/2026-12-23-contextual-icons.md`: passed after formatting the backlog.
- `npm run build:check`: passed, 14 server manifests; no private workspace paths.
- `npx prettier --check app/contact/page.tsx app/contact/styles.css components/break-room.tsx app/about/styles.css app/engineering/page.tsx components/article-card.tsx`: passed.
- `npm run format:check`: blocked only by the existing
  `.impeccable/hook.cache.json` formatting warning; left untouched.
- `npm run graph:status`: graph stale; navigation used direct source inspection.

Remaining acceptance and next action stay under [PORT-010](../BACKLOG.md): review
Contact, About and Writing at desktop/mobile sizes in Vice and Sage once browser
attachment works. No deployment or external account changes performed.
