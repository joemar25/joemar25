// Rules for Snake. No drawing or browser APIs, so tests can play it.
export const size = 17;

/** @typedef {"up" | "down" | "left" | "right"} Direction */
/** @typedef {{ x: number, y: number }} Cell */
/** @type {Record<Direction, Cell>} */
const steps = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
/** @type {Record<Direction, Direction>} */
const opposite = { up: "down", down: "up", left: "right", right: "left" };

/** @param {Cell} a @param {Cell} b */
const same = (a, b) => a.x === b.x && a.y === b.y;

/** @param {Cell[]} body @param {() => number} random @returns {Cell | null} */
function placeFood(body, random) {
  const free = [];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++)
      if (!body.some((part) => same(part, { x, y }))) free.push({ x, y });
  return free.length ? free[Math.floor(random() * free.length)] : null;
}

/** @param {() => number} random */
export function createSnake(random) {
  const y = Math.floor(size / 2);
  const body = [5, 4, 3].map((x) => ({ x, y }));
  return {
    body,
    direction: /** @type {Direction} */ ("right"),
    turns: /** @type {Direction[]} */ ([]),
    food: placeFood(body, random),
    score: 0,
    over: false,
    won: false,
  };
}

/** @typedef {ReturnType<typeof createSnake>} Snake */

/**
 * Remembers up to two turns, so quick corners are not lost between moves.
 * @param {Snake} game @param {Direction} direction @returns {Snake}
 */
export function turn(game, direction) {
  const heading = game.turns.at(-1) ?? game.direction;
  if (
    game.turns.length >= 2 ||
    direction === heading ||
    direction === opposite[heading]
  )
    return game;
  return { ...game, turns: [...game.turns, direction] };
}

/** @param {Snake} game @param {() => number} random @returns {Snake} */
export function step(game, random) {
  if (game.over) return game;
  const [next, ...turns] = game.turns;
  const direction = next ?? game.direction;
  const head = {
    x: game.body[0].x + steps[direction].x,
    y: game.body[0].y + steps[direction].y,
  };
  const ate = game.food !== null && same(head, game.food);
  // The tail moves away this turn, so following it closely is allowed.
  const rest = ate ? game.body : game.body.slice(0, -1);
  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= size ||
    head.y >= size ||
    rest.some((part) => same(part, head))
  )
    return { ...game, direction, turns, over: true };
  const body = [head, ...rest];
  const food = ate ? placeFood(body, random) : game.food;
  const won = food === null;
  return {
    body,
    direction,
    turns,
    food,
    score: game.score + (ate ? 1 : 0),
    over: won,
    won,
  };
}

/** Milliseconds between moves. @param {number} score */
export const pace = (score) => Math.max(75, 150 - score * 3);
