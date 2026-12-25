import assert from "node:assert/strict";
import { test } from "node:test";
import { gameResult } from "../lib/grid-game.mjs";
import {
  casualMove,
  createMatch,
  isComputerTurn,
  newRound,
  nextMark,
  place,
  unbeatableMove,
} from "../lib/tic-tac-toe.mjs";

/** Every way a visitor can play against a computer that picks with `choose`. */
function outcomes(opponent, side, choose) {
  const results = new Set();
  const visited = new Set();
  function visit(match) {
    const key = match.board.map((mark) => mark ?? "-").join("");
    if (visited.has(key)) return;
    visited.add(key);
    const { winner } = gameResult(match.board);
    if (winner) results.add(winner);
    else if (isComputerTurn(match)) {
      const cell = choose(match.board);
      assert.equal(match.board[cell], null);
      visit(place(match, cell));
    } else
      match.board.forEach((mark, cell) => {
        if (!mark) visit(place(match, cell));
      });
  }
  visit(createMatch(opponent, side));
  return results;
}

test("the unbeatable computer never loses, whichever equal move it picks", () => {
  for (const side of ["X", "O"])
    for (const pick of [0, 0.5, 0.999]) {
      const results = outcomes("unbeatable", side, (board) =>
        unbeatableMove(board, () => pick),
      );
      assert.ok(!results.has(side), `${side} won with pick ${pick}`);
      assert.ok(results.has("draw"));
    }
});

test("the unbeatable computer wins at once when it can", () => {
  const board = ["X", "X", null, "O", "O", null, null, null, null];
  assert.equal(
    unbeatableMove(board, () => 0),
    2,
  );
});

test("the casual computer can be trapped, and its slips can be punished", () => {
  const careful = (board) => casualMove(board, () => 0.9);
  const careless = (board) => casualMove(board, () => 0);
  assert.ok(outcomes("casual", "X", careful).has("X"));
  // When it opens and never slips, the best a visitor can get is a draw.
  assert.ok(!outcomes("casual", "O", careful).has("O"));
  assert.ok(outcomes("casual", "O", careless).has("O"));
});

test("the casual computer takes a win before blocking, and blocks otherwise", () => {
  assert.equal(
    casualMove(["X", "X", null, "O", "O", null, null, null, null], () => 0.9),
    2,
  );
  assert.equal(
    casualMove(["X", "X", null, null, "O", null, null, null, null], () => 0.9),
    2,
  );
});

test("turns alternate, bad moves are ignored and each round counts once", () => {
  let match = createMatch("friend");
  for (const cell of [0, 3, 1, 4]) match = place(match, cell);
  assert.equal(nextMark(match.board), "X");
  for (const bad of [0, -1, 9, 0.5]) assert.equal(place(match, bad), match);
  match = place(match, 2);
  assert.deepEqual(match.tally, { X: 1, O: 0, draw: 0 });
  assert.equal(place(match, 5), match);
  const next = newRound(match);
  assert.ok(next.board.every((mark) => mark === null));
  assert.deepEqual(next.tally, match.tally);
  assert.ok(!isComputerTurn(next));
  assert.ok(isComputerTurn(createMatch("casual", "O")));
});
