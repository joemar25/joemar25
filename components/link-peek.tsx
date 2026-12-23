"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { ContactIcon, type IconKind } from "@/components/contact-icon";

const dodges = 2;
const distance = 60;
const dodgeTime = 280;
const patience = 1400;

// Only one icon may be out at a time; this sends the current one home.
let endActiveChase: (() => void) | undefined;

/**
 * Destination icon that pops out of its parent link on hover or focus.
 * Reaching for it makes it dodge twice, then it can be caught and clicked.
 */
export function LinkPeek({ kind }: { kind: IconKind }) {
  const peek = useRef<HTMLSpanElement>(null);
  const attempts = useRef(0);
  const offset = useRef(0);
  const settle = useRef<number>(undefined);
  const reset = useRef<number>(undefined);
  const tether = useRef<HTMLSpanElement>(null);
  const home = useRef<() => void>(undefined);

  useEffect(() => {
    const element = peek.current;
    const link = element?.parentElement;
    if (!element || !link) return;
    function goHome() {
      window.clearTimeout(settle.current);
      window.clearTimeout(reset.current);
      attempts.current = 0;
      offset.current = 0;
      if (endActiveChase === goHome) endActiveChase = undefined;
      delete element!.dataset.chase;
      if (tether.current) tether.current.style.transform = "";
      (element!.firstElementChild as HTMLElement).style.translate = "";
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

  function reach(event: PointerEvent<HTMLSpanElement>) {
    const element = peek.current;
    if (
      !element ||
      event.pointerType !== "mouse" ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    )
      return;
    window.clearTimeout(reset.current);
    if (endActiveChase !== home.current) endActiveChase?.();
    endActiveChase = home.current;
    if (attempts.current >= dodges) {
      element.dataset.chase = "caught";
      return;
    }
    attempts.current += 1;
    const start = element.getBoundingClientRect();
    const limit = document.documentElement.clientWidth - 8;
    const fits = (shift: number) =>
      start.left + shift >= 8 && start.right + shift <= limit;
    const label = element.parentElement?.getBoundingClientRect();
    const beside = Boolean(label && start.left >= label.right);
    let next: number;
    if (beside) {
      // Beside its label: keep running away so it never covers the text.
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
    // A matrix keeps the far end of the line on the icon for the whole move.
    const line = tether.current;
    if (line) {
      const lean = next / line.offsetHeight;
      const reachX = element.offsetWidth / 2 - line.offsetLeft + next;
      line.style.transform = beside
        ? `matrix(${reachX}, 0, 0, 1, 0, 0)`
        : `matrix(1, 0, ${line.offsetTop < 0 ? lean : -lean}, 1, 0, 0)`;
    }
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      element.dataset.chase = "waiting";
    }, dodgeTime);
    rest();
  }

  return (
    <span ref={peek} className="link-peek" aria-hidden="true">
      <span
        className="link-peek-tile"
        onPointerEnter={reach}
        onPointerLeave={rest}
      >
        <ContactIcon kind={kind} />
      </span>
      <span ref={tether} className="link-peek-tether" />
    </span>
  );
}
