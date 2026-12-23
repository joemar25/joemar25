# PORT-010 — Plain view

The owner asked for a "no design" option: a straightforward one-pager showing only what matters, with a better name. It is called Plain view and lives at `/plain`. No commit, push or deployment.

- `app/plain/page.tsx` shows name, role, location, statement, contact links, skills and featured projects, all read from `lib/profile.ts` and published content. The resume link follows the existing server switch.
- `components/site-frame.tsx` leaves out the header, footer, cursor and motion on that route. Grab-to-scroll and the owner's copy guard still apply.
- It is the third item in the Theme menu, reachable by arrows, End or P, and is also linked in the footer. It follows the system light/dark setting and hides its return link when printed.

## Verification and design-critic pass

- `npm test`: 64 passed. Lint, typecheck, build, `npm run build:check` and the production smoke test passed; the smoke test now checks `/plain` for its facts and for the absence of site chrome.
- Chrome desktop, production build: menu keyboard order, opening from the menu, returning to the full site with its theme intact, light and dark rendering. At a simulated 340px width nothing overflowed.
- Fixed afterwards: headings inherited tight letter spacing from the site.
- Unchecked: real phones, Firefox, Safari and printed output.

## Follow-up: one source for details, copying allowed here

The owner asked for the designed site and Plain view to share data edited in one place, and left the copying decision open.

- `lib/profile.mjs` replaces `lib/profile.ts` and now also holds the location, ambition, highlights, repository link and resume file name, which were typed into pages or `lib/resume.mjs`. `tests/profile.test.mjs` fails when a page, component or library repeats one of these details.
- Plain view allows selecting and copying text. Sideways drags on its text select; vertical drags scroll; links are still not draggable. Every other page keeps the copy guard.
- The GitHub profile `README.md` still has its own introduction; only its toolbox is synchronized.
- `npm test`: 67 passed. Lint, typecheck, build and production smoke passed.

## Follow-up: everything on Plain view, README introduction synced

The owner asked for all data to show on Plain view. This supersedes the shorter selection above.

- It now lists both emails, focus areas, the full toolbox, all 17 published projects (featured first, with role, stack, demo and source links), AI practices and article summaries. Drafts stay hidden through the existing publication filter.
- Background, focus areas and AI practices moved from the About page into `lib/profile.mjs`, so both versions share them.
- `npm run profile:sync` now also writes the README introduction; `profile:check` detects drift. The README greeting, project table and contact line remain hand-written.
- `npm test`: 67 passed. Lint, typecheck, build and production smoke passed. Viewed in desktop Chrome, with no overflow at a simulated 340px width.
