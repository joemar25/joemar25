"use client";

import { useRef, useState, type CSSProperties } from "react";
import { GameBoard, type Direction } from "@/components/game-board";
import { saveBest } from "@/lib/best-score.mjs";
import { useBestScore } from "@/lib/use-best-score";
import { createBoard, highest, move, width } from "@/lib/merge-tiles.mjs";

const bestKey = "2048-best";
const place = (row: number, column: number) =>
  `translate(${column * 100}%, ${row * 100}%)`;

function look(value: number): CSSProperties {
  return { "--strength": `${Math.log2(value) * 8}%` } as CSSProperties;
}

export function MergeGame() {
  // A fixed opening keeps the server and browser markup identical.
  const [board, setBoard] = useState(() => createBoard(() => 0.4));
  const live = useRef(board);
  const [status, setStatus] = useState<"idle" | "playing" | "over">("idle");
  const best = useBestScore(bestKey);
  const top = highest(board);

  function play() {
    live.current = createBoard(Math.random);
    setBoard(live.current);
    setStatus("playing");
  }
  function slide(direction: Direction) {
    const next = move(live.current, direction, Math.random);
    if (next === live.current) return;
    live.current = next;
    setBoard(next);
    // Saved every move, because this game can be left at any time.
    saveBest(bestKey, next.score);
    if (next.over) setStatus("over");
  }

  const rows = Array.from({ length: width }, (_, row) =>
    Array.from(
      { length: width },
      (_, column) =>
        board.tiles.find((t) => t.row === row && t.column === column)?.value ??
        "empty",
    ).join(", "),
  );

  return (
    <GameBoard
      name="2048"
      score={board.score}
      best={best}
      overlay={
        status === "playing"
          ? null
          : status === "over"
            ? {
                title: `Score: ${board.score}`,
                text: `No moves left. Your highest tile was ${top}.`,
                action: "Play again",
                onAction: play,
              }
            : {
                title: "Ready?",
                text: "Slide matching tiles together until one says 2048.",
                action: "Play",
                onAction: play,
              }
      }
      announcement={
        status === "over"
          ? `Game over. Score ${board.score}.`
          : status === "playing"
            ? `Score ${board.score}. ${rows.map((row, i) => `Row ${i + 1}: ${row}`).join(". ")}.`
            : ""
      }
      onDirection={slide}
      onRestart={play}
    >
      <div className="merge-grid" aria-hidden="true">
        {Array.from({ length: width * width }, (_, index) => (
          <div
            key={index}
            className="merge-cell"
            style={{
              transform: place(Math.floor(index / width), index % width),
            }}
          />
        ))}
        {[...board.tiles]
          .sort((a, b) => a.id - b.id)
          .map((tile) => (
            <div
              key={tile.id}
              className="merge-tile"
              data-tone={
                tile.value >= 1024 ? "top" : tile.value >= 128 ? "brand" : "mix"
              }
              data-digits={String(tile.value).length}
              style={{
                ...look(tile.value),
                transform: place(tile.row, tile.column),
              }}
            >
              {/* A new key replays the pop when a merge changes the value. */}
              <span key={tile.value}>{tile.value}</span>
            </div>
          ))}
      </div>
    </GameBoard>
  );
}
