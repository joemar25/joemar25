"use client";

import {
  useEffect,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import "./game-board.css";

export type Direction = "up" | "down" | "left" | "right";

const keys: Record<string, Direction> = {
  arrowup: "up",
  w: "up",
  arrowdown: "down",
  s: "down",
  arrowleft: "left",
  a: "left",
  arrowright: "right",
  d: "right",
};
const arrows: [Direction, string][] = [
  ["up", "↑"],
  ["left", "←"],
  ["down", "↓"],
  ["right", "→"],
];
const swipe = 24;

/** Shared frame for direction games: scores, keys, swipes, focus and overlay. */
export function GameBoard({
  name,
  score,
  best,
  overlay,
  announcement,
  onDirection,
  onLeave,
  onPause,
  onRestart,
  children,
}: {
  name: string;
  score: number;
  best: number;
  /** Shown whenever the game is not running. */
  overlay: null | {
    title: string;
    text: string;
    action: string;
    onAction: () => void;
  };
  announcement: string;
  onDirection: (direction: Direction) => void;
  /** Called when focus leaves, the tab hides or the board scrolls away. */
  onLeave?: () => void;
  onPause?: () => void;
  /** For untimed games, which can be given up at any point. */
  onRestart?: () => void;
  children: ReactNode;
}) {
  const board = useRef<HTMLDivElement>(null);
  const action = useRef<HTMLButtonElement>(null);
  const hadFocus = useRef(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const running = overlay === null;

  useEffect(() => {
    if (running) {
      board.current?.focus({ preventScroll: true });
      board.current?.scrollIntoView({ block: "nearest" });
      hadFocus.current = true;
    } else if (hadFocus.current) {
      // Only take focus back if nothing else on the page has it.
      const active = document.activeElement;
      const free =
        active === document.body ||
        board.current?.parentElement?.contains(active);
      if (free && document.hasFocus())
        action.current?.focus({ preventScroll: true });
      hadFocus.current = false;
    }
  }, [running]);

  const leave = useRef(onLeave);
  useEffect(() => {
    leave.current = onLeave;
  });
  useEffect(() => {
    const element = board.current;
    if (!running || !element) return;
    const hidden = () => document.hidden && leave.current?.();
    const observer = new IntersectionObserver(
      ([entry]) => entry.intersectionRatio < 0.35 && leave.current?.(),
      { threshold: 0.35 },
    );
    observer.observe(element);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [running]);

  function keyDown(event: KeyboardEvent) {
    if (!running || event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (onPause && (key === "escape" || key === "p")) {
      event.preventDefault();
      onPause();
    } else if (Object.hasOwn(keys, key)) {
      event.preventDefault();
      onDirection(keys[key]);
    }
  }
  function pointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!running) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = { x: event.clientX, y: event.clientY };
  }
  function pointerMove(event: PointerEvent) {
    if (!running || !start.current) return;
    const x = event.clientX - start.current.x;
    const y = event.clientY - start.current.y;
    if (Math.max(Math.abs(x), Math.abs(y)) < swipe) return;
    // One move per swipe; lift to swipe again.
    start.current = null;
    if (Math.abs(x) > Math.abs(y)) onDirection(x > 0 ? "right" : "left");
    else onDirection(y > 0 ? "down" : "up");
  }
  function pointerEnd() {
    start.current = null;
  }

  // Only a running game claims the board; otherwise grabbing it scrolls.
  const controls = running
    ? {
        role: "application",
        tabIndex: 0,
        "aria-label": `${name} board. Arrow keys move${onPause ? ", Escape pauses" : ""}.`,
        "data-no-drag-scroll": "",
      }
    : {};

  return (
    <section
      className="game"
      aria-label={name}
      onKeyDown={keyDown}
      onBlur={(event) => {
        if (running && !event.currentTarget.contains(event.relatedTarget))
          onLeave?.();
      }}
    >
      <div className="game-bar">
        <p>
          Score <strong>{score}</strong>
        </p>
        <p>
          Best <strong>{best}</strong>
        </p>
        {onPause && (
          <button
            type="button"
            className="game-pause"
            onClick={onPause}
            disabled={!running}
          >
            Pause
          </button>
        )}
        {onRestart && (
          <button
            type="button"
            className="game-pause"
            onClick={() => {
              onRestart();
              board.current?.focus({ preventScroll: true });
            }}
            disabled={!running}
          >
            New game
          </button>
        )}
      </div>
      <div
        ref={board}
        className="game-board"
        data-running={running}
        {...controls}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerEnd}
        onPointerCancel={pointerEnd}
      >
        {children}
        {overlay && (
          <div className="game-overlay">
            <h2>{overlay.title}</h2>
            <p>{overlay.text}</p>
            <button
              ref={action}
              type="button"
              className="game-action"
              onClick={overlay.onAction}
            >
              {overlay.action}
            </button>
          </div>
        )}
      </div>
      <div className="game-pad" role="group" aria-label="Direction buttons">
        {arrows.map(([direction, glyph]) => (
          <button
            key={direction}
            type="button"
            data-direction={direction}
            aria-label={`Move ${direction}`}
            onClick={() => running && onDirection(direction)}
          >
            {glyph}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        {announcement}
      </p>
    </section>
  );
}
