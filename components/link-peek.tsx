"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { ContactIcon, type IconKind } from "@/components/contact-icon";
import { waterTether } from "@/lib/link-water.mjs";

const dodges = 2;
const distance = 60;
const dodgeTime = 480;
const patience = 2200;

// Only one icon may be out at a time; this sends the current one home.
let endActiveChase: (() => void) | undefined;

/** Whether the icon starts beside its label rather than above/below it. */
function placement(element: HTMLElement, link: HTMLElement) {
  return { beside: element.offsetLeft >= link.offsetWidth };
}

/**
 * Destination icon that pops out of its parent link on hover or focus.
 * Reaching for it starts a chase: it dodges twice, can be caught and clicked,
 * then plays again. A flowing water tether follows it around the link.
 */
export function LinkPeek({ kind }: { kind: IconKind }) {
  const peek = useRef<HTMLSpanElement>(null);
  const tile = useRef<HTMLSpanElement>(null);
  const rope = useRef<SVGSVGElement>(null);
  const attempts = useRef(0);
  const offset = useRef({ x: 0, y: 0 });
  const flight = useRef<Animation>(undefined);
  const settle = useRef<number>(undefined);
  const reset = useRef<number>(undefined);
  const frame = useRef<number>(undefined);
  const home = useRef<() => void>(undefined);

  useEffect(() => {
    const element = peek.current;
    const link = element?.parentElement;
    if (!element || !link) return;
    function goHome() {
      window.clearTimeout(settle.current);
      window.clearTimeout(reset.current);
      if (frame.current !== undefined) cancelAnimationFrame(frame.current);
      frame.current = undefined;
      attempts.current = 0;
      offset.current = { x: 0, y: 0 };
      flight.current?.cancel();
      flight.current = undefined;
      if (endActiveChase === goHome) endActiveChase = undefined;
      delete element!.dataset.chase;
      if (tile.current) tile.current.style.translate = "";
    }
    function enterLink() {
      if (endActiveChase !== goHome) endActiveChase?.();
    }
    home.current = goHome;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function changeMotion() {
      if (motion.matches) goHome();
    }
    link.addEventListener("pointerenter", enterLink);
    motion.addEventListener("change", changeMotion);
    return () => {
      link.removeEventListener("pointerenter", enterLink);
      motion.removeEventListener("change", changeMotion);
      goHome();
    };
  }, []);

  function rest() {
    window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => home.current?.(), patience);
  }

  /** Slide the source toward the icon and send ripples along the water. */
  function swingRope(element: HTMLElement, link: HTMLElement) {
    if (frame.current !== undefined) return;
    const strands = rope.current?.querySelectorAll("path");
    const source = rope.current?.querySelector(".water-source");
    const ripple = rope.current?.querySelector(".water-ripple");
    const droplets = rope.current?.querySelectorAll(".water-droplet");
    const radius = parseFloat(getComputedStyle(link).borderTopLeftRadius) || 0;
    function draw(time: number) {
      const box = element.getBoundingClientRect();
      const icon = tile.current?.getBoundingClientRect();
      if (!icon) return;
      const label = link.getBoundingClientRect();
      const { start, points, path } = waterTether(
        {
          left: label.left - box.left,
          right: label.right - box.left,
          top: label.top - box.top,
          bottom: label.bottom - box.top,
        },
        {
          x: icon.left + icon.width / 2 - box.left,
          y: icon.top + icon.height / 2 - box.top,
        },
        time,
        radius,
      );
      strands?.forEach((strand) => strand.setAttribute("d", path));
      [source, ripple].forEach((circle) => {
        circle?.setAttribute("cx", `${start.x}`);
        circle?.setAttribute("cy", `${start.y}`);
      });
      const pulse = (time % 1100) / 1100;
      ripple?.setAttribute("r", `${4 + pulse * 6}`);
      ripple?.setAttribute("opacity", `${(1 - pulse) * 0.65}`);
      droplets?.forEach((drop, index) => {
        const progress = (time / 1400 + index / 3) % 1;
        const position = progress * (points.length - 1);
        const i = Math.min(Math.floor(position), points.length - 2);
        const fraction = position - i;
        drop.setAttribute(
          "cx",
          `${points[i].x + (points[i + 1].x - points[i].x) * fraction}`,
        );
        drop.setAttribute(
          "cy",
          `${points[i].y + (points[i + 1].y - points[i].y) * fraction}`,
        );
        drop.setAttribute("opacity", `${Math.sin(progress * Math.PI) * 0.85}`);
      });
      frame.current = requestAnimationFrame(draw);
    }
    frame.current = requestAnimationFrame(draw);
  }

  function reach(event: PointerEvent<HTMLSpanElement>) {
    const element = peek.current;
    const link = element?.parentElement;
    if (
      !element ||
      !link ||
      event.pointerType !== "mouse" ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    )
      return;
    window.clearTimeout(reset.current);
    if (endActiveChase !== home.current) endActiveChase?.();
    endActiveChase = home.current;
    if (attempts.current >= dodges) {
      element.dataset.chase = "caught";
      // Leaving and reaching again starts the next round.
      attempts.current = 0;
      return;
    }
    attempts.current += 1;
    const start = element.getBoundingClientRect();
    const label = link.getBoundingClientRect();
    const viewport = document.documentElement;
    const limit = viewport.clientWidth - 8;
    const fits = (shift: number) =>
      start.left + shift >= 8 && start.right + shift <= limit;
    let next: number;
    if (placement(element, link).beside) {
      // Beside its label: stay on the far side so it never covers the text.
      next = attempts.current * distance;
      if (!fits(next)) next = 0;
    } else {
      const away = event.clientX > start.left + start.width / 2 ? -1 : 1;
      next = offset.current.x ? -offset.current.x : away * distance;
      if (!fits(next)) next = -next;
      if (!fits(next)) next = 0;
    }
    const previous = offset.current;
    // Sometimes swing down around the label, taking its outside edge first.
    // Keep beside-label icons on their original side throughout the chase.
    const sides = placement(element, link).beside
      ? [label.right + 16 - start.left]
      : [
          label.left - start.width - 16 - start.left,
          label.right + 16 - start.left,
        ];
    const available = sides.filter(fits);
    let down = 0;
    if (available.length && Math.random() < 0.5) {
      const targetY = Math.max(distance, label.bottom + 16 - start.top);
      if (start.bottom + targetY <= viewport.clientHeight - 8) {
        next = available[Math.floor(Math.random() * available.length)];
        down = targetY;
      }
    }
    offset.current = { x: next, y: down };
    // The tile ignores the pointer while it moves, so it cannot catch itself.
    element.dataset.chase = "dodging";
    flight.current?.cancel();
    const translate = (x: number, y: number) => `${x}px ${y}px`;
    // Return above/below the label before moving sideways on the next dodge.
    const beside = placement(element, link).beside;
    const corner = down
      ? { x: next, y: previous.y }
      : { x: previous.x, y: beside ? previous.y : 0 };
    flight.current = event.currentTarget.animate(
      [
        { translate: translate(previous.x, previous.y) },
        { translate: translate(corner.x, corner.y), offset: 0.5 },
        { translate: translate(next, down) },
      ],
      { duration: dodgeTime - 20, easing: "ease-in-out" },
    );
    event.currentTarget.style.translate = translate(next, down);
    swingRope(element, link);
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      element.dataset.chase = "waiting";
    }, dodgeTime);
    rest();
  }

  return (
    <span ref={peek} className="link-peek" aria-hidden="true">
      <svg ref={rope} className="link-peek-rope" width="40" height="40">
        <path className="water-edge" />
        <path className="water-body" />
        <path className="water-glint" />
        <circle className="water-ripple" r="4" />
        <circle className="water-source" r="3" />
        <circle className="water-droplet" r="2.5" />
        <circle className="water-droplet" r="1.7" />
        <circle className="water-droplet" r="2.1" />
      </svg>
      <span
        ref={tile}
        className="link-peek-tile"
        onPointerEnter={reach}
        onPointerLeave={rest}
      >
        <ContactIcon kind={kind} />
      </span>
    </span>
  );
}
