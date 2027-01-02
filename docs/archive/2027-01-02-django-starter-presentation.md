# Django starter presentation — January 2, 2027

Task: [PORT-008](../BACKLOG.md). The owner asked for a better representation of the Django Application Starter and a label explaining that it predates their use of AI coding tools, then approved the proposed portfolio card/project-page update.

## Change and evidence

- The existing card and page used a generic description and a screenshot of the display-settings panel. Existing templates already display each project's category, summary, brief and media descriptions; no new UI component or content schema was needed.
- The card and project-page header now say **Built before I used AI coding tools**. This is an owner-confirmed statement about their workflow, not a claim that AI did not exist or an invented project date.
- The summary and brief explain the reusable layouts and controls for themes, fonts, text size and contrast. The gallery identifies the original interface. Technical notes explain the historical context.
- Original screenshot assets, screenshot capture date, public source link and proof-of-concept classification are preserved. The Django application itself was not redesigned. Source from the local public starter clone and its settings template/options were inspected in the preceding review; no sibling repository was changed.
- Existing limits on unimplemented original tests, unverified accessibility behavior and production configuration remain visible in the technical notes. No production-readiness claim was added.

## Verification and design-critic pass

- `npm run lint`: passed.
- `npm test`: 82 tests passed. No new test was added for this reversible copy update.
- `npm run build` and `npm run typecheck`: passed. The existing missing-`metadataBase` warning remains under PORT-010.
- `PORTFOLIO_TEST_ORIGIN=http://127.0.0.1:3107 node tests/smoke.mjs` (set through PowerShell): passed against the local production server with resume delivery disabled, including five published writing entries.
- One-off HTTP assertions against `/projects` and `/projects/django-template`: both returned 200 and contained the exact historical label and updated summary. The project page contained the original-interface heading and revised outcome. Both original WebP screenshot paths returned 200 with `image/webp` content types.
- `npm run docs:check`: passed after the tracking update (97 Markdown files). `npx prettier --check docs/BACKLOG.md content/projects/django-template.md`: passed.
- `npm run format:check`: flags 22 unrelated existing files, including page/style, profile/test, company-project and journal content. They were preserved. The changed Django content passes focused formatting.
- Source critic: the existing card supports wrapping and uses a zero minimum width; the label uses the same text treatment as other categories. Removed repetitive historical wording from the brief and caption. Original assets and full-size-image access remain intact. No new controls, motion or focus-order changes.
- Browser attachment was attempted through the browser skill and rejected with a network-policy requirement. No rendered screenshots, responsive measurements or keyboard-interaction acceptance are claimed. **Source review completed; rendered desktop/mobile review pending.**

## Screenshot follow-up — January 2, 2027

The owner reported missing screenshots. The gallery had only the original settings panel while the starter now has three pages. Added desktop and phone captures of the overview, example and preferences pages (light and dark), and a new card image. The original panel stays as the last gallery image. Captions and text say the current look was refreshed with AI help; the category still describes the original work.

Overview and example were captured from starter commit `eff86be`; preferences from `5da2ce7`, the pushed dropdown alignment fix. Both were temporary local runs. The starter's 4 Django and 4 JavaScript tests passed.

## Picture viewer, all projects — January 2, 2027

The owner asked to replace the full-size text link with an icon on the picture, and to open the picture large with animation. `components/zoomable-image.tsx` opens a native dialog; the picture grows from its place to 96% of the screen width or 90% of its height, whichever comes first, leaving room above for the close button. The owner found the button misplaced in the screen corner, so it now sits just above the picture's top-right edge. The trigger stays a link so grabbing a picture still scrolls the page and Ctrl-click still opens the file.

Design-critic pass in local Chrome (1920, 1440, 1280 and 390 px, both themes, reduced motion): open, Esc, close button, click to close, keyboard open, interrupted animation, focus return, no scrolling behind, grab-scroll from a picture, no sideways overflow and no console errors. Finding fixed: pale pictures blended into the light theme, so the backdrop is dark in both themes. Safari and Firefox were not tested.

## Remaining scope

Next task: PORT-008 — rendered desktop/mobile review of this presentation when browser attachment works, plus the existing selected-public-project source/history, attribution and runtime acceptance. PORT-010 retains the launch/metadata/formatting limitations. The owner approved publishing this change to `main` later on January 2, 2027.

## Earlier PORT-008 implementation evidence

[Portfolio self-entry removed](2026-12-26-hide-portfolio-project.md): unpublished at owner request; content/code retained with comments for future reuse. [Content development review](2026-12-08-content-development.md): 17 public overviews (six repo additions + portfolio case study), corrected Entropy/POC claims, 34 shared tools, media/metrics support, 13 unpublished structures. 31 tests/build/types/packaging/HTTP pass; external runtime, attribution/history and rendered acceptance remain partial [Project screenshots](2026-12-26-project-screenshots.md): all nine public demos and the Django starter now have covers and gallery images.
