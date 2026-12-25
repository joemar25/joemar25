"use client";

import { useEffect, useState } from "react";
import { gameResult } from "@/lib/grid-game.mjs";
import {
  casualMove,
  createMatch,
  isComputerTurn,
  newRound,
  nextMark,
  place,
  unbeatableMove,
} from "@/lib/tic-tac-toe.mjs";
import "./tic-tac-toe.css";

const opponents = [
  {
    value: "unbeatable",
    label: "Unbeatable",
    note: "Uses minimax to check every possible ending. A draw is the best you can get.",
  },
  {
    value: "casual",
    label: "Casual",
    note: "Looks one move ahead and sometimes slips. Try setting a trap.",
  },
  {
    value: "friend",
    label: "A friend",
    note: "Two players, one screen. Take turns.",
  },
];
const sides = [
  { value: "X", label: "X, first" },
  { value: "O", label: "O, second" },
];
const thinkingTime = 450;

function Choice({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="ttt-choice">
      <legend>{legend}</legend>
      <div>
        {options.map((option) => (
          <label key={option.value}>
            <input
              className="visually-hidden"
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Mark({ mark }: { mark: string }) {
  return (
    <svg className="ttt-mark" viewBox="0 0 40 40" aria-hidden="true">
      {mark === "X" ? (
        <path d="m10 10 20 20M30 10 10 30" />
      ) : (
        <circle cx="20" cy="20" r="11" />
      )}
    </svg>
  );
}

const position = (cell: number) =>
  `row ${Math.floor(cell / 3) + 1}, column ${(cell % 3) + 1}`;

export function TicTacToe() {
  const [match, setMatch] = useState(() => createMatch());
  const { opponent, side, board, last, tally } = match;
  const { winner, line } = gameResult(board);
  const computer = isComputerTurn(match);
  const friend = opponent === "friend";

  useEffect(() => {
    if (!computer) return;
    // A new round or setting cancels the pending move.
    const timer = window.setTimeout(() => {
      const choose = opponent === "casual" ? casualMove : unbeatableMove;
      setMatch((now) => place(now, choose(board, Math.random)));
    }, thinkingTime);
    return () => window.clearTimeout(timer);
  }, [computer, opponent, board]);

  const message =
    winner === "draw"
      ? "It’s a draw."
      : winner
        ? friend
          ? `${winner} wins!`
          : winner === side
            ? "You win!"
            : "The computer wins."
        : computer
          ? "Computer is thinking…"
          : friend
            ? `${nextMark(board)}’s turn.`
            : "Your turn.";
  const name = (mark: string) =>
    friend ? mark : mark === side ? `You (${mark})` : `Computer (${mark})`;

  return (
    <section className="ttt" aria-label="Tic-tac-toe">
      <div className="ttt-settings">
        <Choice
          legend="Play against"
          name="ttt-opponent"
          options={opponents}
          value={opponent}
          onChange={(value) => setMatch(createMatch(value, side))}
        />
        {!friend && (
          <Choice
            legend="Play as"
            name="ttt-side"
            options={sides}
            value={side}
            onChange={(value) => setMatch(createMatch(opponent, value))}
          />
        )}
      </div>
      <p className="ttt-note">
        {opponents.find(({ value }) => value === opponent)?.note}
      </p>
      <div className="ttt-bar">
        <p className="ttt-status" role="status">
          {last !== null && !computer && (
            <span className="visually-hidden">
              {board[last]} played {position(last)}.{" "}
            </span>
          )}
          {message}
        </p>
        <button
          type="button"
          className="ttt-new"
          data-ready={Boolean(winner) || undefined}
          onClick={() => setMatch(newRound)}
        >
          {winner ? "Play again" : "New round"}
        </button>
      </div>
      <div className="ttt-board" role="group" aria-label="Tic-tac-toe board">
        {board.map((mark, cell) => (
          <button
            key={cell}
            type="button"
            className="ttt-cell"
            data-mark={mark ?? undefined}
            data-winner={line.includes(cell) || undefined}
            aria-label={`Row ${Math.floor(cell / 3) + 1}, column ${(cell % 3) + 1}: ${mark ?? "empty"}`}
            aria-disabled={Boolean(mark || winner || computer)}
            onClick={() => {
              if (!computer) setMatch((now) => place(now, cell));
            }}
          >
            {mark && <Mark mark={mark} />}
          </button>
        ))}
      </div>
      <dl className="ttt-tally">
        <div>
          <dt>{name("X")}</dt>
          <dd>{tally.X}</dd>
        </div>
        <div>
          <dt>Draws</dt>
          <dd>{tally.draw}</dd>
        </div>
        <div>
          <dt>{name("O")}</dt>
          <dd>{tally.O}</dd>
        </div>
      </dl>
    </section>
  );
}
