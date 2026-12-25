export const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function gameResult(board) {
  for (const line of lines) {
    if (
      board[line[0]] &&
      line.every((cell) => board[cell] === board[line[0]])
    ) {
      return { winner: board[line[0]], line };
    }
  }
  return { winner: board.every(Boolean) ? "draw" : null, line: [] };
}

export function playRound(board, cell) {
  if (
    !Number.isInteger(cell) ||
    cell < 0 ||
    cell > 8 ||
    board[cell] ||
    gameResult(board).winner
  )
    return board;
  const next = [...board];
  next[cell] = "X";
  if (gameResult(next).winner) return next;
  for (const mark of ["O", "X"]) {
    for (const index of [4, 0, 2, 6, 8, 1, 3, 5, 7]) {
      if (next[index]) continue;
      const trial = [...next];
      trial[index] = mark;
      if (gameResult(trial).winner === mark) {
        next[index] = "O";
        return next;
      }
    }
  }
  const index = [4, 0, 2, 6, 8, 1, 3, 5, 7].find((index) => !next[index]);
  if (index !== undefined) next[index] = "O";
  return next;
}
