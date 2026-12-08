"use client";

import { useEffect, useRef } from "react";
import { themeChangeEvent } from "@/lib/theme.mjs";

const interactive =
  'a[href], button:not(:disabled), [role="button"], summary, input[type="checkbox"], input[type="radio"]';
const textInput =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, select, iframe, [contenteditable="true"]';

export function NeonCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const pulse = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = cursor.current;
    const ripple = pulse.current;
    if (!element || !ripple) return;
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame: number | null = null;
    let animation: Animation | undefined;
    let targetX = 0,
      targetY = 0,
      x = 0,
      y = 0,
      lastTime = 0;
    let visible = false;

    function hide() {
      visible = false;
      element!.dataset.visible = "false";
      delete document.documentElement.dataset.neonCursor;
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      animation?.cancel();
      element!.dataset.pressed = "false";
    }

    function draw(time: number) {
      const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
      lastTime = time;
      const follow = 1 - Math.exp(-elapsed / 55);
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      element!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame =
        Math.hypot(targetX - x, targetY - y) > 0.1
          ? requestAnimationFrame(draw)
          : null;
    }

    function move(event: PointerEvent) {
      if (
        document.documentElement.dataset.theme !== "vice" ||
        !media.matches ||
        event.pointerType !== "mouse"
      ) {
        hide();
        return;
      }
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(textInput)) {
        hide();
        return;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      element!.dataset.interactive = String(
        Boolean(target?.closest(interactive)),
      );
      if (!visible) {
        x = targetX;
        y = targetY;
        lastTime = 0;
        element!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        element!.dataset.visible = "true";
        document.documentElement.dataset.neonCursor = "true";
        visible = true;
      }
      if (frame === null) {
        lastTime = 0;
        frame = requestAnimationFrame(draw);
      }
    }

    function press(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !media.matches) {
        hide();
        return;
      }
      move(event);
      if (!visible || event.button !== 0) return;
      element!.dataset.pressed = "true";
      // Ripple belongs at the actual click, independently of the trailing ring.
      ripple!.style.left = `${event.clientX}px`;
      ripple!.style.top = `${event.clientY}px`;
      animation?.cancel();
      animation = ripple!.animate(
        [
          { opacity: 0.7, transform: "translate(-50%, -50%) scale(0.5)" },
          { opacity: 0, transform: "translate(-50%, -50%) scale(2.2)" },
        ],
        { duration: 420, easing: "ease-out" },
      );
    }
    function release() {
      element!.dataset.pressed = "false";
    }
    function keyboard(event: KeyboardEvent) {
      if (
        [
          "Tab",
          "Escape",
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
        ].includes(event.key)
      )
        hide();
    }
    function visibility() {
      if (document.hidden) hide();
    }

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", move, { passive: true });
    document.addEventListener("pointerdown", press, { passive: true });
    document.addEventListener("pointerup", release, { passive: true });
    document.addEventListener("pointercancel", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("keydown", keyboard);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("blur", hide);
    window.addEventListener(themeChangeEvent, hide);
    window.addEventListener("resize", hide);
    document.addEventListener("scroll", hide, { passive: true, capture: true });
    media.addEventListener("change", hide);
    return () => {
      hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", move);
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("pointerup", release);
      document.removeEventListener("pointercancel", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("keydown", keyboard);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("blur", hide);
      window.removeEventListener(themeChangeEvent, hide);
      window.removeEventListener("resize", hide);
      document.removeEventListener("scroll", hide, true);
      media.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div aria-hidden="true" className="neon-cursor-layer">
      <div ref={cursor} className="neon-cursor">
        <span className="neon-cursor-ring" />
      </div>
      <span ref={pulse} className="neon-cursor-pulse" />
    </div>
  );
}
