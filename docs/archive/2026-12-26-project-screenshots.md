# PORT-008 — Project screenshots and refreshed demos

The owner asked for the displayed projects to be cloned for future updates and for their screenshots to be shown.

## Clones

Twelve repositories were cloned beside this one, joining the three already there. Blobless clones (`--filter=blob:none`) fetch older file versions on demand. The AI-generated portfolio has no repository. Private repositories stay unnamed on the public pages.

## Screenshots

- Thirteen WebP images under `public/projects/<slug>/` cover all nine public demos and the Django starter. The first image is both the card cover and the first gallery item, shared through a YAML anchor.
- Captured with desktop Chrome on December 26, 2026. No sign-in, device code, tracking number or wallet was used.
- The Django image comes from a local run; its hosted copy returned HTTP 500.
- The OJT blog image is cropped to Joemar's posts, which leaves out a classmate's profile and contact links.
- The AI-generated portfolio shows one image that no longer loads on the live page; its caption says so.
- The command-line, algorithm and microservices projects have no interface to capture and keep the drawn cards.

## Text corrections

- Alis Go now describes the rebuilt sample site and links its public source.
- Demo check dates moved to December 26. Notes for Animal Guesser, TicTacToe and Django say what was exercised.
- The README's Entropy source link pointed at an unrelated starter; it now matches the project page.

## Verification and design-critic pass

- `npm test`: 75 passed. Lint, build, `npm run build:check`, typecheck, docs, profile and production smoke checks passed. `npm run format:check` reports only `.impeccable/hook.cache.json`, a git-ignored local tool cache.
- Chrome against the production build: Projects and Alis Go at 1280px and 390px; Home, Plain view and Django at 1280px. No missing images, failed requests or sideways overflow.
- Design-critic pass: covers crop cleanly and the drawn cards still sit well beside them. No blocking findings. Small text inside covers is unreadable at card size; each project page links the full image.
- Unchecked: the second color theme, real phones, Firefox and Safari.

## Follow-up: purpose, method and result

The owner asked for visuals that show what each project achieved, then asked to keep it light because visitors can read the repository.

- Every project has a three-part `brief`. Images come first; long notes sit in a closed "Technical notes" section.
- CPU scheduling, sorting and the 8-puzzle have step-through visuals. The other three projects without a screen have drawn covers. `node scripts/draw-project-covers.mjs` redraws all six covers.
- The schedule and puzzle numbers match the compiled originals. The C scheduler crashed as published because it writes past its process array; it was run from a scratch copy with spare memory. The published source is unchanged.
- Sorting times are the team's own averages from the project README, not a new benchmark.
- 79 tests, lint, build, types and production smoke passed. Rendered in Chrome: both themes at 1280px, and 390px views without sideways overflow. Chart colors passed the color-blind separation check on both themes.
