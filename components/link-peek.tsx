"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { ContactIcon, type IconKind } from "@/components/contact-icon";

const dodges = 2;
const distance = 60;
const dodgeTime = 280;
const patience = 2200;

// Only one icon may be out at a time; this sends the current one home.
let endActiveChase: (() => void) | undefined;

/** Where the icon sits around its link, and where its rope is tied. */
function placement(element: HTMLElement, link: HTMLElement) {
  const { offsetLeft: x, offsetTop: y, offsetWidth: size } = element;
  if (x >= link.offsetWidth)
    return {
      beside: true,
      tieX: link.offsetWidth - x + 8,
      tieY: size / 2,
      bow: 7,
    };
  // Bow away from the label so the rope never crosses its text.
  return y >= link.offsetHeight
    ? {
        beside: false,
        tieX: size / 2,
        tieY: link.offsetHeight - y + 3,
        bow: 14,
      }
    : { beside: false, tieX: size / 2, tieY: -y - 5, bow: -14 };
}

/**
 * Destination icon that pops out of its parent link on hover or focus.
 * Reaching for it starts a chase: it dodges twice, can be caught and clicked,
 * then plays again. A springy rope ties it to its link throughout.
 */
export function LinkPeek({ kind }: { kind: IconKind }) {
  const peek = useRef<HTMLSpanElement>(null);
  const tile = useRef<HTMLSpanElement>(null);
  const rope = useRef<SVGSVGElement>(null);
  const attempts = useRef(0);
  const offset = useRef(0);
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
      offset.current = 0;
      if (endActiveChase === goHome) endActiveChase = undefined;
      delete element!.dataset.chase;
      if (tile.current) tile.current.style.translate = "";
    }
    function enterLink() {
      if (endActiveChase !== goHome) endActiveChase?.();
    }
    home.current = goHome;
    link.addEventListener("pointerenter", enterLink);
    return () => {
      link.removeEventListener("pointerenter", enterLink);
      goHome();
    };
  }, []);

  function rest() {
    window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => home.current?.(), patience);
  }

  /** Follows the icon every frame; the middle of the rope lags on a spring. */
  function swingRope(element: HTMLElement, link: HTMLElement) {
    if (frame.current !== undefined) return;
    const { tieX, tieY, bow } = placement(element, link);
    const strands = rope.current?.querySelectorAll("path");
    rope.current?.querySelector("circle")?.setAttribute("cx", `${tieX}`);
    rope.current?.querySelector("circle")?.setAttribute("cy", `${tieY}`);
    let x = tieX;
    let y = tieY;
    let speedX = 0;
    let speedY = 0;
    let last = 0;
    function draw(time: number) {
      const step = last ? Math.min((time - last) / 1000, 0.032) : 0.016;
      last = time;
      const box = element.getBoundingClientRect();
      const icon = tile.current?.getBoundingClientRect();
      if (!icon) return;
      const endX = icon.left + icon.width / 2 - box.left;
      const endY = icon.top + icon.height / 2 - box.top;
      const sway = Math.sin(time / 260) * 4;
      const targetX = (tieX + endX) / 2 + sway;
      const targetY = (tieY + endY) / 2 + bow + sway / 2;
      speedX += ((targetX - x) * 260 - speedX * 13) * step;
      speedY += ((targetY - y) * 260 - speedY * 13) * step;
      x += speedX * step;
      y += speedY * step;
      const curve = [tieX, tieY, x, y, endX, endY].map((n) => n.toFixed(1));
      const path = `M${curve[0]} ${curve[1]}Q${curve[2]} ${curve[3]} ${curve[4]} ${curve[5]}`;
      strands?.forEach((strand) => strand.setAttribute("d", path));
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
    const limit = document.documentElement.clientWidth - 8;
    const fits = (shift: number) =>
      start.left + shift >= 8 && start.right + shift <= limit;
    let next: number;
    if (placement(element, link).beside) {
      // Beside its label: stay on the far side so it never covers the text.
      next = attempts.current * distance;
      if (!fits(next)) next = 0;
    } else {
      const away = event.clientX > start.left + start.width / 2 ? -1 : 1;
      next = offset.current ? -offset.current : away * distance;
      if (!fits(next)) next = -next;
    }
    offset.current = next;
    // The tile ignores the pointer while it moves, so it cannot catch itself.
    element.dataset.chase = "dodging";
    event.currentTarget.style.translate = `${next}px 0`;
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
        <path className="rope-edge" />
        <path className="rope-body" />
        <path className="rope-twist" />
        <circle className="rope-knot" r="5" />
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
