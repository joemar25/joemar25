# PORT-010 — Full tic-tac-toe

The owner asked to bring their college tic-tac-toe, `mar-tic-tac-toe`, up to the standard of this site. It was cloned beside this repository for reference and left unchanged. No commit, push or deployment.

## Implementation

- `/play/tic-tac-toe` has an unbeatable or casual computer, a two-player mode, a choice of X or O, and a tally for the current match. Rules are in `lib/tic-tac-toe.mjs`, the interface in `components/tic-tac-toe.tsx`. About keeps the smaller game.
- The original's "A\*" opponent performs no A\* search; it scores each next move. It is called Casual here. It could not be beaten when it opened, so it now plays a random move one time in five.
- In the original, a reset while the computer was thinking let the late move land on the new board. A new round or setting now cancels it.
- Stop, continue and saved games were left out because rounds are short.

## Verification and design-critic pass

- `npm test`: 72 passed. Tests walk every visitor choice: the unbeatable computer never loses from either side, and Casual can be beaten from both.
- Lint, build, `npm run build:check`, typecheck, documentation checks and the production smoke test passed. `npm run format:check` reports only the ignored, tool-generated `.impeccable/hook.cache.json`.
- Chrome desktop, production build: both themes, keyboard play, a two-player win, playing as O, clicks ignored while the computer thinks, and a cancelled late move. At a simulated 292px content width nothing overflowed.
- Finding fixed: the board started too low and the new-round button was off screen.
- Unchecked: real phones and touch, screen readers, high-contrast mode, Firefox and Safari.
