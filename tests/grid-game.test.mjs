import assert from "node:assert/strict";
import { test } from "node:test";
import { gameResult, playRound } from "../lib/grid-game.mjs";

test("game recognizes lines and draws and preserves finished/occupied cells", () => {
  for (const line of [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]) {
    for (const mark of ["X", "O"]) {
      const board = Array(9).fill(null);
      for (const cell of line) board[cell] = mark;
      assert.deepEqual(gameResult(board), { winner: mark, line });
      assert.equal(playRound(board, 8), board);
    }
  }
  assert.equal(
    gameResult(["X", "O", "X", "X", "O", "O", "O", "X", "X"]).winner,
    "draw",
  );
  const board = playRound(Array(9).fill(null), 0);
  assert.equal(playRound(board, 0), board);
  for (const invalid of [-1, 9, 0.5])
    assert.equal(playRound(board, invalid), board);
});

test("browser takes a winning move and blocks the user's immediate win", () => {
  const winning = ["O", "O", null, "X", null, null, "X", null, null];
  const snapshot = [...winning];
  assert.equal(gameResult(playRound(winning, 8)).winner, "O");
  assert.deepEqual(winning, snapshot);
  const blocked = playRound(
    ["X", "X", null, null, "O", null, null, null, null],
    6,
  );
  assert.equal(blocked[2], "O");
});

test("every reachable user choice preserves existing moves and ends without extra turns", () => {
  const visited = new Set();
  const outcomes = new Set();
  function visit(board) {
    const key = JSON.stringify(board);
    if (gameResult(board).winner) {
      outcomes.add(gameResult(board).winner);
      return;
    }
    if (visited.has(key)) return;
    visited.add(key);
    for (let cell = 0; cell < 9; cell++) {
      if (board[cell]) continue;
      const next = playRound(board, cell);
      assert.equal(next[cell], "X");
      board.forEach((mark, index) => {
        if (mark) assert.equal(next[index], mark);
      });
      const x = next.filter((mark) => mark === "X").length;
      const o = next.filter((mark) => mark === "O").length;
      assert.ok(x === o || (gameResult(next).winner && x === o + 1));
      visit(next);
    }
  }
  visit(Array(9).fill(null));
  assert.ok(outcomes.has("O"));
  assert.ok(outcomes.has("draw"));
});
