export const games = [
  {
    slug: "snake",
    name: "Snake",
    line: "Eat, grow, and don’t bite yourself.",
    help: "Use the arrow keys, W A S D, or swipe on the board. Press P or Esc to pause.",
  },
  {
    slug: "2048",
    name: "2048",
    line: "Slide matching tiles together. No timer.",
    help: "Use the arrow keys, W A S D, or swipe on the board. Matching tiles merge.",
  },
  {
    slug: "neon-drift",
    name: "Neon Drift",
    line: "Dodge blocks on a 3D track that speeds up.",
    help: "",
  },
  {
    slug: "tic-tac-toe",
    name: "Tic-tac-toe",
    line: "Face the computer or a friend. One rival never loses.",
    help: "Rebuilt from a game I first made in college. Changing a setting starts a new match.",
  },
] as const;

export type GameSlug = (typeof games)[number]["slug"];

export function findGame(slug: GameSlug) {
  return games.find((game) => game.slug === slug)!;
}
