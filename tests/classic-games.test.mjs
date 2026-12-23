import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { createBoard, move } from "../lib/merge-tiles.mjs";
import { createSnake, pace, size, step, turn } from "../lib/snake.mjs";

const zero = () => 0;
const values = (board) => {
  const grid = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
  for (const tile of board.tiles) grid[tile.row][tile.column] = tile.value;
  return grid;
};
const boardOf = (grid) => {
  const tiles = grid.flatMap((line, row) =>
    line.flatMap((value, column) =>
      value ? [{ id: row * 4 + column + 1, value, row, column }] : [],
    ),
  );
  return { tiles, nextId: 100, score: 0, over: false };
};
const empty = [0, 0, 0, 0];

test("snake grows on food, never spawns food on itself and scores once", () => {
  const game = { ...createSnake(zero), food: { x: 6, y: 8 } };
  const next = step(game, zero);
  assert.equal(next.body.length, 4);
  assert.equal(next.score, 1);
  assert.equal(
    next.body.some((p) => p.x === next.food.x && p.y === next.food.y),
    false,
  );
  assert.equal(step(next, zero).body.length, 4);
});

test("snake ignores reversals but remembers two quick turns", () => {
  const game = createSnake(zero);
  assert.equal(turn(game, "left"), game);
  const queued = turn(turn(turn(game, "up"), "left"), "down");
  assert.deepEqual(queued.turns, ["up", "left"]);
  const moved = step(step(queued, zero), zero);
  assert.deepEqual(moved.body[0], { x: 4, y: 7 });
});

test("walls and the body end a snake run, while the leaving tail does not", () => {
  let game = { ...createSnake(zero), food: { x: 0, y: 0 } };
  for (let i = 0; i < size; i++) game = step(game, zero);
  assert.equal(game.over, true);
  assert.equal(step(game, zero), game);

  const square = [
    { x: 5, y: 5 },
    { x: 5, y: 6 },
    { x: 6, y: 6 },
    { x: 6, y: 5 },
  ];
  const loop = { ...createSnake(zero), body: square, food: { x: 0, y: 0 } };
  assert.equal(step(loop, zero).over, false);
  const longer = { ...loop, body: [...square, { x: 7, y: 5 }] };
  assert.equal(step(longer, zero).over, true);
});

test("snake speeds up to a limit", () => {
  assert.ok(pace(5) < pace(0));
  assert.equal(pace(1000), 75);
});

test("2048 merges each tile once per slide, towards the slide", () => {
  const row = (line, direction) =>
    move(boardOf([line, empty, empty, empty]), direction, () => 0.99);
  const left = row([2, 2, 2, 2], "left");
  assert.deepEqual(values(left)[0], [4, 4, 0, 0]);
  assert.equal(left.score, 8);
  assert.deepEqual(values(row([2, 2, 2, 0], "right"))[0], [0, 0, 2, 4]);
  assert.deepEqual(values(row([4, 2, 2, 0], "left"))[0], [4, 4, 0, 0]);
  const column = [2, 2, 4, 0].map((value) => [value, 0, 0, 0]);
  const down = values(move(boardOf(column), "down", zero));
  assert.deepEqual(
    down.map((line) => line[0]),
    [2, 0, 4, 4],
  );
});

test("2048 adds a tile only after a real move and ends when stuck", () => {
  const still = boardOf([[2, 0, 0, 0], empty, empty, empty]);
  assert.equal(move(still, "left", zero), still);
  assert.equal(move(still, "right", zero).tiles.length, 2);
  const stuck = move(
    boardOf([
      [0, 8, 16, 32],
      [16, 32, 64, 128],
      [8, 16, 32, 64],
      [128, 64, 16, 8],
    ]),
    "left",
    zero,
  );
  assert.equal(stuck.over, true);
  assert.equal(move(stuck, "right", zero), stuck);
});

test("2048 keeps tile ids and cells unique through a long random game", () => {
  let seed = 7;
  const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
  let board = createBoard(random);
  const directions = ["up", "left", "down", "right"];
  for (let i = 0; i < 4000 && !board.over; i++) {
    board = move(board, directions[Math.floor(random() * 4)], random);
    const cells = board.tiles.map((t) => t.row * 4 + t.column);
    assert.equal(new Set(cells).size, cells.length);
    assert.equal(new Set(board.tiles.map((t) => t.id)).size, cells.length);
  }
  assert.equal(board.over, true);
  assert.equal(board.tiles.length, 16);
});

test("every listed game has its own page", () => {
  const source = fs.readFileSync("lib/games.ts", "utf8");
  const slugs = [...source.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
  assert.equal(slugs.length, 4);
  for (const slug of slugs)
    assert.ok(fs.existsSync(`app/play/${slug}/page.tsx`), slug);
});
