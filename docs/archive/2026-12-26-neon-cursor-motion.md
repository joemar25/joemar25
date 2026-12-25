# Neon cursor motion — PORT-010

The owner requested animation for the pink/cyan rounded hover outline shown in
their screenshot. The existing cursor already followed the mouse, changed shape
over controls and rippled on click; its border colors were static.

`app/globals.css` now animates a masked conic gradient around the outline every
three seconds. The border stays aligned to the circle or rounded square while the
colors travel. The animation pauses when the cursor is hidden. Existing hover
sizes, pressed size, click ripple and pointer transparency remain in place.
No dependency or JavaScript change was needed.

## Verification and design critic

2026-12-26, local working tree:

- `npm run lint`: passed.
- `npm test`: passed, 72 tests.
- `npm run build`: passed, all 36 pages generated.
- `npm run typecheck`: passed.
- `npm run docs:check`: passed (85 Markdown files).
- `npm run format:check`: blocked by unrelated formatting in
  `.impeccable/hook.cache.json`; that cache was left untouched. Focused
  `npx prettier --check app/globals.css docs/BACKLOG.md` passed.
- `git diff --check`: passed.
- Source review: motion stays within the existing fine-pointer, hover and
  no-reduced-motion media query. The decorative layer remains hidden from
  assistive technology and cannot intercept clicks. The masked center leaves
  content visible; border motion does not rotate or resize the outline itself.
- Source review completed; rendered desktop/mobile review pending. Browser setup
  returned `No browser is available`; no screenshots or rendered interaction
  checks were performed. Visual pacing and border masking need browser acceptance.
- Graphify status reported a stale graph; direct source inspection was used.

Implementation and automated verification are complete; PORT-010 remains Partial
for rendered acceptance. No fixing commit/PR exists. Next: PORT-010 browser review
of cursor motion, both themes, reduced motion and touch behavior.
