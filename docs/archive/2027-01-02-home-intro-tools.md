# PORT-004 / PORT-010 — Home introduction and full toolbox

The owner rejected the introduction shown in a screenshot and requested a View all control for Tools I use. These requests prioritize this scoped presentation work. Existing article-card, engineering-style, backlog and generated-type edits were preserved. No commit, push or deployment was made.

## Change and evidence

The shared profile statement previously emphasized sole-developer status and criticized the employer's previous software. It now reads: “I build web, mobile and desktop applications for logistics, along with the data sync that connects them.” The generated GitHub README introduction was synchronized from the same source.

Home previously showed only nine featured tools in a scrolling row; the full 34-tool grouped list already existed on About. Home now reuses that list under View all tools / Show less. A small client disclosure controls server-rendered content, with an animated grid-height/fade transition and rotating chevron. The featured row pauses while expanded. No new tools, proficiency claims, dependencies or duplicate toolbox data were added.

Owner screenshot follow-up: the font chevron looked small and misaligned beside the label. Replaced it with a fixed 16px outlined SVG chevron, centered by the button's flex alignment, with rounded strokes and no shrinking. Rotation and reduced-motion selectors now target the SVG. Source critic confirms decorative accessibility semantics and unchanged disclosure state; rendered acceptance remains open.

Follow-up verification: `npm run lint`, `npm test` (82 passing), `npm run build`, `npm run typecheck`, `npm run docs:check`, `npx prettier --check components/tools-disclosure.tsx app/globals.css docs/BACKLOG.md` and `git diff --check` passed. The existing metadataBase and line-ending warnings remain. No disclosure logic or route changed; browser review remains the next PORT-010 action.

Owner follow-up: the featured row repeated tools already shown in the open list. It now collapses and fades while the full list opens, using the same 360ms grid-height/240ms opacity transition, and returns on Show less. The hidden row is inert, hidden from assistive technology and its scroll is paused; reduced motion switches instantly. Source review completed; rendered desktop/mobile review pending (browser extension not connected).

## Verification — 2027-01-02

- Inspected working tree, affected source/tests and recent profile commits, including `7a47095`.
- `npm run graph:status` reported stale; `npm run graph:build` passed and `node scripts/graphify.mjs query SkillList` confirmed Home as its consumer before editing.
- Read the installed Next.js client-directive guide before adding the interactive boundary.
- `npm run profile:sync` and `npm run profile:check` passed.
- `npm run lint` passed; `npm test` passed all 82 tests.
- `npm run build` and `npm run typecheck` passed. The existing missing canonical-origin/metadataBase warning remains tracked in PORT-010.
- Production server: `node node_modules/next/dist/bin/next start --port 3100`; `$env:PORTFOLIO_TEST_ORIGIN='http://127.0.0.1:3100'; node tests/smoke.mjs` passed all route/content/security checks.
- A direct Node HTTP assertion checked the revised profile statement, absence of the rejected sentence, View all tools label, initially collapsed ARIA state and all 34 toolbox entries in Home HTML; passed. This verifies server output, not client interaction or animation.
- `npm run format:check` reported 19 unrelated files; they were left unchanged. `npx prettier --check app/page.tsx app/globals.css components/toolbox.tsx components/tools-disclosure.tsx lib/profile.mjs docs/BACKLOG.md docs/archive/2027-01-02-home-intro-tools.md` passed. `npm run docs:check` passed (99 Markdown files); `git diff --check` passed with line-ending warnings only.

## Design critic

Source review covered Home, the shared toolbox, both palette variables, mobile section-heading rules, semantic heading order and disclosure behavior. The full list uses existing wrapping tool chips and categories. The button has a 44px minimum height, native keyboard behavior, expanded state and an associated panel ID. The collapsed panel is inert and hidden from assistive technology; focus stays on the button. Reduced-motion preferences disable the panel and chevron transitions. The source fix removes employer criticism from the introduction without inventing achievements.

Source review completed; rendered desktop/mobile review pending. Browser connection returned `No browser is available`; troubleshooting guidance was read, but follow-up discovery could not access the runtime (`agent is not defined`). No visual smoothness, actual keyboard interaction, narrow-screen layout or screenshots were verified.

Outcome: implementation and automated verification complete; owner wording acceptance and rendered acceptance remain open in PORT-004/PORT-010. Next: PORT-010 rendered Home disclosure review at desktop/mobile widths, both themes, reduced motion and rapid toggling, alongside the existing Writing review.
