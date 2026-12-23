"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { saveBest } from "@/lib/best-score.mjs";
import { bestKey } from "@/lib/neon-drift.mjs";
import { themeChangeEvent } from "@/lib/theme.mjs";
import "./neon-drift.css";

type Engine = ReturnType<typeof import("@/lib/neon-drift-engine").createDrift>;
type Status = "idle" | "loading" | "playing" | "paused" | "over" | "failed";

const directions: Record<string, number> = {
  ArrowLeft: -1,
  a: -1,
  A: -1,
  ArrowRight: 1,
  d: 1,
  D: 1,
};
const motionQuery = "(prefers-reduced-motion: reduce)";

function watchMotion(notify: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export function NeonDrift() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const score = useRef<HTMLSpanElement>(null);
  const action = useRef<HTMLButtonElement>(null);
  const engine = useRef<Engine>(undefined);
  const held = useRef<string[]>([]);
  const takeFocus = useRef(false);
  const mounted = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState({ score: 0, best: 0, record: false });
  const [attempt, setAttempt] = useState(0);
  const reducedMotion = useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
  const [calmChoice, setCalmChoice] = useState<boolean>();
  const calm = calmChoice ?? reducedMotion;
  const playing = status === "playing";

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      engine.current?.dispose();
      engine.current = undefined;
    };
  }, []);

  useEffect(() => {
    if (playing) {
      stage.current?.focus({ preventScroll: true });
      stage.current?.scrollIntoView({ block: "nearest" });
    } else if (takeFocus.current)
      action.current?.focus({ preventScroll: true });
    takeFocus.current = false;
  }, [playing]);

  function pause(refocus: boolean) {
    held.current = [];
    engine.current?.pause();
    takeFocus.current = refocus;
    setStatus((now) => (now === "playing" ? "paused" : now));
  }

  useEffect(() => {
    const element = stage.current;
    if (!playing || !element) return;
    const stop = () => {
      held.current = [];
      engine.current?.pause();
      setStatus((now) => (now === "playing" ? "paused" : now));
    };
    const visibility = () => document.hidden && stop();
    const theme = () =>
      engine.current?.theme(document.documentElement.dataset.theme);
    const observer = new IntersectionObserver(
      ([entry]) => entry.intersectionRatio < 0.35 && stop(),
      { threshold: 0.35 },
    );
    observer.observe(element);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener(themeChangeEvent, theme);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener(themeChangeEvent, theme);
    };
  }, [playing]);

  async function play() {
    if (!engine.current) {
      setStatus("loading");
      try {
        const { createDrift } = await import("@/lib/neon-drift-engine");
        if (!mounted.current || !canvas.current) return;
        engine.current = createDrift(canvas.current, {
          onScore(value) {
            if (score.current) score.current.textContent = String(value);
          },
          onOver(value) {
            finish(value);
          },
          onLost() {
            fail();
          },
        });
      } catch {
        if (mounted.current) fail();
        return;
      }
    }
    engine.current.theme(document.documentElement.dataset.theme);
    engine.current.start(calm);
    runCalm.current = calm;
    setStatus("playing");
  }
  const runCalm = useRef(false);

  function finish(value: number) {
    held.current = [];
    takeFocus.current = true;
    setResult({ score: value, ...saveBest(bestKey(runCalm.current), value) });
    setStatus("over");
  }

  function fail() {
    engine.current?.dispose();
    engine.current = undefined;
    takeFocus.current = true;
    // A canvas keeps its lost context, so the next try needs a new one.
    setAttempt((count) => count + 1);
    setStatus("failed");
  }

  function resume() {
    engine.current?.theme(document.documentElement.dataset.theme);
    engine.current?.resume();
    setStatus("playing");
  }

  function steer() {
    engine.current?.steer(directions[held.current.at(-1) ?? ""] ?? 0);
  }
  function keyDown(event: KeyboardEvent) {
    if (!playing || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "Escape" || event.key.toLowerCase() === "p") {
      event.preventDefault();
      pause(true);
    } else if (event.key in directions) {
      event.preventDefault();
      held.current = [
        ...held.current.filter((key) => key !== event.key),
        event.key,
      ];
      steer();
    }
  }
  function keyUp(event: KeyboardEvent) {
    if (!(event.key in directions)) return;
    held.current = held.current.filter((key) => key !== event.key);
    if (playing) steer();
  }
  function aim(event: PointerEvent<HTMLDivElement>) {
    if (!playing || (event.target as Element).closest("button")) return;
    if (event.type === "pointerdown")
      event.currentTarget.setPointerCapture(event.pointerId);
    const box = event.currentTarget.getBoundingClientRect();
    engine.current?.aim((event.clientX - box.left) / box.width);
  }

  // Only a running game claims the stage; otherwise grabbing it scrolls the page.
  const controls = playing
    ? {
        role: "application",
        tabIndex: 0,
        "aria-label":
          "Neon Drift game. Left and right arrows steer, Escape pauses.",
        "data-no-drag-scroll": "",
      }
    : {};

  return (
    <section className="drift" aria-label="Neon Drift">
      <div
        ref={stage}
        className="drift-stage"
        data-status={status}
        {...controls}
        onKeyDown={keyDown}
        onKeyUp={keyUp}
        onPointerDown={aim}
        onPointerMove={aim}
        onBlur={(event) => {
          if (playing && !event.currentTarget.contains(event.relatedTarget))
            pause(false);
        }}
      >
        <canvas
          key={attempt}
          ref={canvas}
          aria-hidden="true"
          hidden={status === "idle" || status === "failed"}
        />
        {playing ? (
          <div className="drift-hud">
            <span ref={score} className="drift-score" aria-hidden="true">
              0
            </span>
            <button
              type="button"
              className="drift-pause"
              onClick={() => pause(true)}
            >
              Pause
            </button>
          </div>
        ) : (
          <div className="drift-overlay">
            <h2>
              {status === "over"
                ? `${result.score} points`
                : status === "paused"
                  ? "Paused"
                  : status === "failed"
                    ? "Graphics unavailable"
                    : "Neon Drift"}
            </h2>
            <p>
              {status === "over"
                ? result.record
                  ? "That’s your new best."
                  : `Your best is ${result.best}.`
                : status === "paused"
                  ? "Your run is right where you left it."
                  : status === "failed"
                    ? "Neon Drift needs WebGL, and your browser couldn’t run it. Tic-tac-toe works without it."
                    : "Steer through the gaps. Collect the diamonds."}
            </p>
            <button
              ref={action}
              type="button"
              className="drift-start"
              disabled={status === "loading"}
              onClick={status === "paused" ? resume : play}
            >
              {status === "over"
                ? "Play again"
                : status === "paused"
                  ? "Resume"
                  : status === "failed"
                    ? "Try again"
                    : status === "loading"
                      ? "Loading…"
                      : "Play"}
            </button>
          </div>
        )}
      </div>
      <p className="visually-hidden" role="status">
        {status === "over"
          ? `Game over. ${result.score} points. Your best is ${result.best}.`
          : status === "failed"
            ? "The game could not start."
            : ""}
      </p>
      <div className="drift-details">
        <p>
          Move your mouse, drag a finger, or use ← → or A and D. Press P or Esc
          to pause. Your best score is saved only in this browser.
        </p>
        <label className="drift-calm">
          <input
            type="checkbox"
            checked={calm}
            onChange={(event) => setCalmChoice(event.target.checked)}
          />
          Calm mode: slower, less motion
        </label>
      </div>
    </section>
  );
}
