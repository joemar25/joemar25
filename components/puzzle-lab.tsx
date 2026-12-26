"use client";

import { useState } from "react";
import {
  LabBars,
  LabChoice,
  LabPlayer,
  usePlayer,
} from "@/components/lab-player";
import { tileDistance } from "@/lib/algorithm-lab.mjs";

export type PuzzleLevel = "easy" | "medium" | "hard";
export type PuzzleRun = {
  boards: number[][];
  moves: string[];
  astar: number;
  ids: number;
};
const levels = [
  ["easy", "Easy"],
  ["medium", "Medium"],
  ["hard", "Hard"],
] as const;
const tiles = [1, 2, 3, 4, 5, 6, 7, 8];
const count = new Intl.NumberFormat("en-US");

export function PuzzleLab({ runs }: { runs: Record<PuzzleLevel, PuzzleRun> }) {
  const [level, setLevel] = useState<PuzzleLevel>("hard");
  const run = runs[level];
  const player = usePlayer(run.boards.length, 650);
  const board = run.boards[player.frame];
  const move = run.moves[player.frame - 1];
  const away = tileDistance(board);
  return (
    <>
      <p className="lab-lead">
        Slide tiles into the gap until they circle the board in order. Press
        play to watch the shortest solution the program found.
      </p>
      <LabChoice
        legend="Starting board"
        options={levels}
        value={level}
        onChange={(next) => {
          setLevel(next);
          player.restart();
        }}
      />
      <LabPlayer
        player={player}
        label="Move"
        value={`${player.frame} of ${player.last}`}
      />
      <div className="puzzle-stage">
        <div
          className="puzzle-board"
          role="img"
          aria-label={`Board: ${[0, 3, 6]
            .map((at) =>
              board
                .slice(at, at + 3)
                .map((tile) => tile || "gap")
                .join(" "),
            )
            .join(", ")}`}
        >
          {tiles.map((tile) => {
            const at = board.indexOf(tile);
            return (
              <span
                key={tile}
                style={{
                  transform: `translate(${(at % 3) * 100}%, ${Math.floor(at / 3) * 100}%)`,
                }}
              >
                <b>{tile}</b>
              </span>
            );
          })}
        </div>
        <dl className="puzzle-facts">
          <div>
            <dt>Gap moves</dt>
            <dd>
              {move ?? "Start"}
              {move && (
                <span aria-hidden="true">
                  {" "}
                  {{ Up: "↑", Down: "↓", Left: "←", Right: "→" }[move]}
                </span>
              )}
            </dd>
          </div>
          <div>
            <dt>Steps from home, all tiles</dt>
            <dd>{away === 0 ? "0, solved" : away}</dd>
          </div>
        </dl>
      </div>
      <LabBars
        title="Boards explored to find it"
        best="A* search"
        rows={[
          {
            name: "A* search",
            value: run.astar,
            text: count.format(run.astar),
          },
          {
            name: "Iterative deepening",
            value: run.ids,
            text: count.format(run.ids),
          },
        ]}
      />
      <p className="lab-result">
        <b>A good hint saves the work:</b> A* counts how far tiles are from home
        and tries the most promising board first. Both methods found{" "}
        {run.moves.length} moves here, but iterative deepening explored{" "}
        {count.format(Math.round(run.ids / run.astar))} times as many boards.
      </p>
    </>
  );
}
