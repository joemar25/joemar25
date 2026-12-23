"use client";

import { useEffect, useRef, useState } from "react";
import { GameBoard, type Direction } from "@/components/game-board";
import { saveBest } from "@/lib/best-score.mjs";
import { useBestScore } from "@/lib/use-best-score";
import { createSnake, pace, size, step, turn } from "@/lib/snake.mjs";

const bestKey = "snake-best";
type Status = "idle" | "playing" | "paused" | "over";

export function SnakeGame() {
  // A fixed opening keeps the server and browser markup identical.
  const [game, setGame] = useState(() => createSnake(() => 0.62));
  const live = useRef(game);
  const [status, setStatus] = useState<Status>("idle");
  const best = useBestScore(bestKey);
  const [record, setRecord] = useState(false);
  const delay = pace(game.score);

  useEffect(() => {
    if (status !== "playing") return;
    const timer = window.setInterval(() => {
      live.current = step(live.current, Math.random);
      setGame(live.current);
      if (!live.current.over) return;
      setRecord(saveBest(bestKey, live.current.score).record);
      setStatus("over");
    }, delay);
    return () => window.clearInterval(timer);
  }, [status, delay]);

  function play() {
    live.current = createSnake(Math.random);
    setGame(live.current);
    setStatus("playing");
  }
  const pause = () => setStatus((now) => (now === "playing" ? "paused" : now));
  function steer(direction: Direction) {
    live.current = turn(live.current, direction);
  }

  const result = game.won
    ? "You filled the whole board!"
    : record
      ? "That’s your new best."
      : `Your best is ${best}.`;
  const overlay =
    status === "playing"
      ? null
      : status === "paused"
        ? {
            title: "Paused",
            text: "Your snake is waiting.",
            action: "Resume",
            onAction: () => setStatus("playing"),
          }
        : status === "over"
          ? {
              title: `Score: ${game.score}`,
              text: result,
              action: "Play again",
              onAction: play,
            }
          : {
              title: "Ready?",
              text: "Eat the food. Avoid the walls and your own tail.",
              action: "Play",
              onAction: play,
            };

  return (
    <GameBoard
      name="Snake"
      score={game.score}
      best={best}
      overlay={overlay}
      announcement={
        status === "over" ? `Game over. Score ${game.score}. ${result}` : ""
      }
      onDirection={steer}
      onLeave={pause}
      onPause={pause}
    >
      <svg
        className="snake-field"
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
      >
        {game.food && (
          <circle
            className="snake-food"
            cx={game.food.x + 0.5}
            cy={game.food.y + 0.5}
            r="0.38"
          />
        )}
        {game.body.map((part, index) => (
          <rect
            key={index}
            className={index ? "snake-part" : "snake-head"}
            x={part.x + 0.05}
            y={part.y + 0.05}
            width="0.9"
            height="0.9"
            rx="0.24"
          />
        ))}
      </svg>
    </GameBoard>
  );
}
