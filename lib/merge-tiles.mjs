// Rules for 2048. Tiles keep their ids while sliding, so they can animate.
export const width = 4;

/** @typedef {"up" | "down" | "left" | "right"} Direction */
/** @typedef {{ id: number, value: number, row: number, column: number }} Tile */
/** @typedef {{ tiles: Tile[], nextId: number, score: number, over: boolean }} Board */

/** @param {Board} board @param {() => number} random @returns {Board} */
function addTile(board, random) {
  const free = [];
  for (let row = 0; row < width; row++)
    for (let column = 0; column < width; column++)
      if (!board.tiles.some((t) => t.row === row && t.column === column))
        free.push({ row, column });
  if (!free.length) return board;
  const spot = free[Math.floor(random() * free.length)];
  const value = random() < 0.9 ? 2 : 4;
  return {
    ...board,
    tiles: [...board.tiles, { id: board.nextId, value, ...spot }],
    nextId: board.nextId + 1,
  };
}

/** @param {() => number} random @returns {Board} */
export function createBoard(random) {
  const empty = { tiles: [], nextId: 1, score: 0, over: false };
  return addTile(addTile(empty, random), random);
}

/** @param {Board} board @param {Direction} direction */
function slide(board, direction) {
  const across = direction === "left" || direction === "right";
  const reverse = direction === "right" || direction === "down";
  /** @type {Tile[]} */
  const tiles = [];
  let gained = 0;
  let moved = false;
  for (let line = 0; line < width; line++) {
    const row = board.tiles
      .filter((t) => (across ? t.row : t.column) === line)
      .sort((a, b) => (across ? a.column - b.column : a.row - b.row));
    if (reverse) row.reverse();
    let place = 0;
    for (let i = 0; i < row.length; i++) {
      const tile = row[i];
      const merges = row[i + 1]?.value === tile.value;
      const at = reverse ? width - 1 - place : place;
      const spot = across
        ? { row: line, column: at }
        : { row: at, column: line };
      if (merges) {
        // The farther tile survives and slides into the merge.
        const value = tile.value * 2;
        tiles.push({ id: row[i + 1].id, value, ...spot });
        gained += value;
        i++;
      } else tiles.push({ ...tile, ...spot });
      if (merges || tile.row !== spot.row || tile.column !== spot.column)
        moved = true;
      place++;
    }
  }
  return { tiles, gained, moved };
}

/** @type {Direction[]} */
const directions = ["up", "down", "left", "right"];

/**
 * A slide that moves nothing is ignored and adds no tile.
 * @param {Board} board @param {Direction} direction
 * @param {() => number} random @returns {Board}
 */
export function move(board, direction, random) {
  if (board.over) return board;
  const { tiles, gained, moved } = slide(board, direction);
  if (!moved) return board;
  const next = addTile(
    { ...board, tiles, score: board.score + gained },
    random,
  );
  return { ...next, over: !directions.some((d) => slide(next, d).moved) };
}

/** @param {Board} board */
export const highest = (board) =>
  Math.max(...board.tiles.map((tile) => tile.value));
