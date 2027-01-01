# Random downward swings and water tether — PORT-010

## Header attachment correction

Owner screenshot showed a gap between the Contact pill and water source. The
source incorrectly used the 10px wave-clearance box as its attachment boundary.
It now projects onto the actual rounded outline, using the link's computed
corner radius, and joins a short outward lead to the cleared wave path. Theme
colors, chase and navigation behavior are preserved.

Design-critic source pass: compared the supplied screenshot with the geometry;
checked the pill contour and separate wave clearance. Added a regression using
the screenshot's pill dimensions. Source review completed; rendered
desktop/mobile review pending. Existing browser limitation remains open.

Correction verification: `node --test tests/link-water.test.mjs` passed 4/4;
`npm test` passed 76/76; `npm run lint`, `npm run build` (36 pages),
`npm run typecheck` and `npm run docs:check` (87 Markdown files) passed.
`npm run format:check` retains the unrelated generated cache warning; focused
changed-file formatting and `git diff --check` passed. Next: PORT-010 rendered
attachment, motion and layout acceptance; no commit or deployment created.

## Current water refinement

The owner's follow-up requested a tether that moves to a convenient attachment
point and looks like water. The earlier downward-swing edits below were already
in the working tree and are preserved.

The striped rope is replaced by a theme-colored stream with moving glints,
three travelling droplets and a small ripple at its source. The source
slides along the nearest link edge/corner as the icon moves. Sampled waves are
kept outside a padded label boundary and smoothed into an SVG path. Geometry is
in the browser-safe `lib/link-water.mjs`; the shared component handles drawing
and cleanup. No SVG filters, dependencies or external requests were added.

The existing mouse-only chase remains gated by reduced-motion preference. A
preference change during a chase now also resets it and stops its frame loop.
The stream is decorative, hidden from accessibility APIs, and ignores pointer
input. Tile/label navigation and focus targets retain their existing behavior.

The owner rejected the initial fixed cyan skin as inaccurate to the theme. That
source review missed the palette mismatch. The correction removes all literal
colors from the water selectors: Sage uses the existing sage accent, green brand
rim/ripples and cream highlights; Vice uses the existing cyan focus color, pink
brand rim/ripples and pale ink highlights. CSS variables resolve against the
current theme, including while a chase is active.

Revised source design-critic review: traced every water stroke/fill to the
active palette and checked layer widths, source movement, label clearance,
pointer passthrough,
animation cleanup and the live reduced-motion reset. The full-orbit geometry
test samples the actual smoothed path with stroke clearance. It does not prove
rendered polish. Source review completed; rendered desktop/mobile review pending.
Browser bootstrap was unavailable in this session as recorded below. Both
themes, real viewport edges, pacing and visual droplet/ripple acceptance remain
open under PORT-010. Graphify remains stale; direct source navigation was used.

Refinement verification (full suite, lint, build, types, docs and formatting
rerun after the theme correction):

- `node --test tests/link-water.test.mjs`: 3/3 passed (sliding source on all
  edges/corners, sampled smoothed-path clearance throughout a full orbit at four
  animation times, moving waves and finite zero-length geometry).
- `npm test`: 75/75 passed, including the three water-geometry tests.
- `npm run lint`, `npm run build`, `npm run typecheck`: passed; 36 pages built.
- `npm run docs:check`: passed, 86 Markdown files.
- `npm run format:check`: still reports only the existing generated
  `.impeccable/hook.cache.json` warning. Focused Prettier checks of changed
  maintained source and backlog passed. `git diff --check` passed.
- No route/content behavior changed, so production HTTP smoke was not repeated.
  No commit, push or deployment created. Next: PORT-010 rendered acceptance.

## Earlier downward-swing implementation

The owner requested that the tethered link icons also come down randomly, as
illustrated beside Home's “Let’s talk” button. The existing chase only translated
icons horizontally. The working tree was clean; relevant local history included
`07e3d13` and `36a4956` for the shared `LinkPeek` component.

`components/link-peek.tsx` now gives each mouse dodge a 50% chance to swing down
when there is room. It randomly chooses an available outside edge, moves around
that edge before descending, and keeps both destinations inside the viewport with
an 8px margin. Icons originally beside a label stay on that side. When there is
insufficient room below, the icon uses its sideways dodge instead. The rope
follows the tile and routes around the label during the downward swing.

The two-dodge catch, 2.2-second reset, one active chase, keyboard focus, touch and
reduced-motion behavior remain in place. Reset/unmount cancels the added Web
Animation as well as the existing timers and rope frame. No new dependency,
route, public content or external service was added.

## Design-critic pass

Source review completed; rendered desktop/mobile review pending.

- Reviewed above-button, below-header and beside-text placement, viewport bounds,
  label clearance, pointer suppression while moving, catch/reset cleanup and the
  existing mouse/reduced-motion guard. The downward route uses an outside corner
  so the tile avoids the link text. Its rope also bends around that edge.
- Browser skill bootstrap returned `No browser is available`; its troubleshooting
  lookup also failed because no runtime agent was initialized. No screenshots,
  interactions or viewport emulation were claimed.
- Pending acceptance under PORT-010: desktop/mobile layout in Vice and Sage,
  visible rope clearance and motion pacing, catching/clicking, keyboard focus,
  and rendered reduced motion. This source review is not rendered acceptance.
- Graphify reported a stale graph; navigation used direct source/history reads.

## Earlier downward-swing verification

- `npm test`: 72/72 passed. Existing suite; no rendered chase coverage.
- `npm run lint`, `npm run build` and `npm run typecheck`: passed on the final
  component source. The build generated all 36 pages.
- `npm run docs:check`: passed, 86 Markdown files.
- `npm run format:check`: blocked only by the existing generated
  `.impeccable/hook.cache.json` formatting warning; unrelated cache left alone.
  `npx prettier --check components/link-peek.tsx docs/BACKLOG.md`: passed.
  The archive is excluded by the repository's formatter configuration.
- No fixing commit, push or deployment created. Next task: PORT-010 rendered
  motion and layout acceptance, including this interaction.

## Rendered desktop check

Checked the production build in desktop Chrome (1920px wide) on Home's
“Let’s talk” link, in Vice and Sage, with a real pointer. The choice of
direction was forced once each way by replacing `Math.random` in the page.

- The icon popped out, dodged sideways and swung below the button, then returned
  home. No sampled frame was outside the viewport or over the label.
- The water used each theme's own colours, and its source moved to the nearest
  edge or corner. No page errors were raised.
- `npm test` 75/75, `lint`, `build`, `typecheck` and `docs:check` passed again.
- Still open under PORT-010: other links, catching and clicking the icon,
  keyboard focus, rendered reduced motion, mobile layout, Firefox and Safari.
