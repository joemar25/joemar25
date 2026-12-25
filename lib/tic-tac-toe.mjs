import { gameResult, lines } from "./grid-game.mjs";

const other = (mark) => (mark === "X" ? "O" : "X");
const emptyCells = (board) => board.flatMap((mark, cell) => (mark ? [] : cell));
const withMark = (board, cell, mark) =>
  board.map((old, index) => (index === cell ? mark : old));

/** X always opens, so the marks on the board say whose turn it is. */
export function nextMark(board) {
  return emptyCells(board).length % 2 ? "X" : "O";
}

const known = new Map();
/** Value of a position for the side to move; quicker wins are worth more. */
function outlook(board) {
  const key = board.map((mark) => mark ?? "-").join("");
  if (!known.has(key)) known.set(key, search(board));
  return known.get(key);
}

function search(board) {
  const { winner } = gameResult(board);
  if (winner === "draw") return 0;
  const empty = emptyCells(board);
  // Only the side that just moved can have won.
  if (winner) return -(empty.length + 1);
  const mark = nextMark(board);
  return Math.max(
    ...empty.map((cell) => -outlook(withMark(board, cell, mark))),
  );
}

/** Minimax: plays out every ending, then picks among the equally good moves. */
export function unbeatableMove(board, random) {
  let choices = emptyCells(board);
  // Every opening leads to a draw with best play.
  if (choices.length < 9) {
    const mark = nextMark(board);
    const values = choices.map((cell) => -outlook(withMark(board, cell, mark)));
    const best = Math.max(...values);
    choices = choices.filter((_, index) => values[index] === best);
  }
  return choices[Math.floor(random() * choices.length)];
}

/** Scores only its next move: win, block, then build lines. Sometimes it slips. */
export function casualMove(board, random) {
  const empty = emptyCells(board);
  if (random() < 0.2) return empty[Math.floor(random() * empty.length)];
  const mark = nextMark(board);
  const score = (cell) => {
    const next = withMark(board, cell, mark);
    if (gameResult(next).winner === mark) return 1000;
    let value = cell === 4 ? 5 : cell % 2 ? 0 : 3;
    if (gameResult(withMark(board, cell, other(mark))).winner === other(mark))
      value += 500;
    for (const line of lines) {
      const marks = line.map((index) => next[index]);
      if (!marks.includes(other(mark)))
        value += 10 * marks.filter(Boolean).length;
    }
    return value;
  };
  return empty.reduce((best, cell) =>
    score(cell) > score(best) ? cell : best,
  );
}

/** @returns {{ opponent: string, side: string, board: (string | null)[], last: number | null, tally: { X: number, O: number, draw: number } }} */
export function createMatch(opponent = "unbeatable", side = "X") {
  return {
    opponent,
    side,
    board: Array(9).fill(null),
    last: null,
    tally: { X: 0, O: 0, draw: 0 },
  };
}

export function isComputerTurn({ opponent, side, board }) {
  return (
    opponent !== "friend" &&
    !gameResult(board).winner &&
    nextMark(board) !== side
  );
}

export function place(match, cell) {
  if (match.board[cell] !== null || gameResult(match.board).winner)
    return match;
  const board = withMark(match.board, cell, nextMark(match.board));
  const { winner } = gameResult(board);
  const tally = winner
    ? { ...match.tally, [winner]: match.tally[winner] + 1 }
    : match.tally;
  return { ...match, board, last: cell, tally };
}

export function newRound(match) {
  return { ...match, board: Array(9).fill(null), last: null };
}
