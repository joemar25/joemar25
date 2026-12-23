"use client";

import Link from "next/link";
import { useEffect, useRef, type PointerEvent } from "react";

const letters = ["j", "o", "e", "m", "a", "r"];
const hopTime = 240;

/**
 * Site name linking home. On hover its dot tumbles across the letters and
 * back, squashing each one it lands on, until the pointer leaves.
 */
export function Wordmark() {
  const dot = useRef<HTMLSpanElement>(null);
  const playing = useRef<Animation[]>([]);

  useEffect(
    () => () => playing.current.forEach((animation) => animation.cancel()),
    [],
  );

  function play(event: PointerEvent<HTMLAnchorElement>) {
    const ball = dot.current;
    if (
      !ball ||
      event.pointerType !== "mouse" ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    )
      return;
    playing.current.forEach((animation) => animation.cancel());
    const tiles = [
      ...event.currentTarget.querySelectorAll<HTMLElement>(".wordmark-letter"),
    ];
    const start = ball.offsetLeft + ball.offsetWidth / 2;
    // Over the letters from the last to the first, then back again.
    const order = [...tiles.keys()].reverse();
    const route = [...order, ...order.slice(0, -1).reverse()];
    const stops = [
      { x: 0, y: 0 },
      ...route.map((index) => ({
        x: tiles[index].offsetLeft + tiles[index].offsetWidth / 2 - start,
        // The j is taller because of its own dot.
        y: index === 0 ? -0.76 : -0.57,
      })),
      { x: 0, y: 0 },
    ];
    const hops = stops.length - 1;
    const timing = { duration: hops * hopTime, iterations: Infinity };
    const height = (y: number) => `translateY(${y}em)`;
    playing.current = [
      ball.animate(
        stops.map(({ x }) => ({ translate: `${x}px 0` })),
        timing,
      ),
      ball.animate(
        stops.flatMap(({ y }, index) => {
          const landing = {
            transform: height(y),
            offset: index / hops,
            easing: "ease-out",
          };
          if (index === hops) return [landing];
          const peak = Math.min(y, stops[index + 1].y) - 0.35;
          return [
            landing,
            {
              transform: height(peak),
              offset: (index + 0.5) / hops,
              easing: "ease-in",
            },
          ];
        }),
        timing,
      ),
      ball.firstElementChild!.animate(
        [
          { transform: "rotate(0deg)" },
          { transform: `rotate(${-90 * order.length}deg)`, offset: 0.5 },
          { transform: "rotate(0deg)" },
        ],
        timing,
      ),
      ...tiles.map((tile, index) => {
        const rest = { transform: "none", color: "inherit" };
        const hits = route.flatMap((stop, position) => {
          if (stop !== index) return [];
          const at = (position + 1) / hops;
          return [
            { ...rest, offset: at - 0.15 / hops },
            // It flashes once the dot has left, so the two stay distinct.
            {
              transform: "scale(1.1, 0.8)",
              color: "inherit",
              offset: at + 0.08 / hops,
            },
            {
              transform: "scale(0.95, 1.1)",
              color: "var(--brand)",
              offset: at + 0.4 / hops,
            },
            { ...rest, offset: at + 0.8 / hops },
          ];
        });
        return tile.animate([rest, ...hits, rest], timing);
      }),
    ];
  }

  function stop() {
    // Everything glides back from wherever it is.
    const moving = playing.current;
    const targets = new Set(
      moving.map((animation) => (animation.effect as KeyframeEffect).target),
    );
    const current = [...targets].flatMap((target) => {
      if (!target) return [];
      const { translate, transform, color } = getComputedStyle(target);
      return [{ target, from: { translate, transform, color } }];
    });
    moving.forEach((animation) => animation.cancel());
    playing.current = current.map(({ target, from }) =>
      target.animate([from, {}], {
        duration: 280,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      }),
    );
  }

  return (
    <Link
      className="wordmark"
      href="/"
      aria-label="Joemar home"
      onPointerEnter={play}
      onPointerLeave={stop}
    >
      {letters.map((letter) => (
        <span className="wordmark-letter" key={letter}>
          {letter}
        </span>
      ))}
      <span ref={dot} className="wordmark-dot">
        <span>.</span>
      </span>
    </Link>
  );
}
