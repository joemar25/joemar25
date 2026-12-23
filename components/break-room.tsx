"use client";

import { useState } from "react";
import { gameResult, playRound } from "@/lib/grid-game.mjs";

export function BreakRoom() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const result = gameResult(board);
  const moves = board.filter(Boolean).length;
  const message =
    result.winner === "X"
      ? "You win. Nicely played!"
      : result.winner === "O"
        ? "This round is mine. Rematch?"
        : result.winner === "draw"
          ? "A well-matched draw."
          : "Your move.";
  return (
    <section className="break-room" aria-labelledby="break-room-title">
      <div className="play-label">
        <span className="play-spark" aria-hidden="true">
          ✳
        </span>{" "}
        A LITTLE PLAY, A LITTLE LOGIC <span>01</span>
      </div>
      <h2 id="break-room-title">
        Your next
        <br />
        <em>good move.</em>
      </h2>
      <p>You’re X. I’m O. Get three in a row.</p>
      <div className="play-board" role="group" aria-label="Tic-tac-toe board">
        {board.map((mark, index) => (
          <button
            key={index}
            type="button"
            className={`play-cell${result.line.includes(index) ? " play-cell-winner" : ""}`}
            data-mark={mark ?? undefined}
            aria-label={`Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}: ${mark ?? "empty"}`}
            aria-disabled={Boolean(mark || result.winner)}
            onClick={() => setBoard((current) => playRound(current, index))}
          >
            <span aria-hidden="true">
              {mark ?? <span className="play-cell-dot">·</span>}
            </span>
          </button>
        ))}
      </div>
      <div className="play-result">
        <p role="status" aria-live="polite">
          {message}
        </p>
        <span>{String(moves).padStart(2, "0")} / 09</span>
      </div>
      <button
        className="play-reset"
        type="button"
        onClick={() => setBoard(Array(9).fill(null))}
      >
        New round <span aria-hidden="true">↻</span>
      </button>
      <p className="play-footnote">A small break from the serious stuff.</p>
    </section>
  );
}
