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
