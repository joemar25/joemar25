"use client";

import { useEffect } from "react";

// Links scroll when grabbed; other controls, editable regions and nested scrollers keep native gestures.
const controls =
  'button, input, textarea, select, label, summary, iframe, video, audio, [role], [tabindex], [contenteditable]:not([contenteditable="false"]), [draggable="true"], [data-no-drag-scroll]';

export function DragScroll() {
  useEffect(() => {
    let gesture: {
      id: number;
      x: number;
      y: number;
      active: boolean;
      selectable: boolean;
    } | null = null;
    let suppressClick = false;
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastTime = 0;
    let targetY = 0;

    function animate(time: number) {
      frame = 0;
      const distance = targetY - window.scrollY;
      const elapsed = lastTime ? Math.min(time - lastTime, 64) : 16;
      lastTime = time;
      const next =
        Math.abs(distance) <= 1 || reducedMotion.matches
          ? targetY
          : window.scrollY + distance * (1 - Math.exp(-elapsed / 35));
      window.scrollTo({ top: next, behavior: "instant" });
      if (Math.abs(targetY - window.scrollY) > 1) {
        frame = requestAnimationFrame(animate);
      } else {
        window.scrollTo({ top: targetY, behavior: "instant" });
        lastTime = 0;
      }
    }

    function release() {
      gesture = null;
      delete root.dataset.dragScrolling;
    }

    function stop() {
      release();
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }

    function down(event: PointerEvent) {
      stop();
      suppressClick = false;
      if (
        event.pointerType !== "mouse" ||
        event.button !== 0 ||
        event.shiftKey ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        !(event.target instanceof Element) ||
        event.target.closest(controls) ||
        event.clientX >= root.clientWidth ||
        event.clientY >= root.clientHeight
      )
        return;

      for (
        let node: Element | null = event.target;
        node && node !== document.body && node !== root;
        node = node.parentElement
      ) {
        const style = getComputedStyle(node);
        if (/(auto|scroll)/.test(style.overflowY + style.overflowX)) return;
      }
      gesture = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        active: false,
        selectable: getComputedStyle(event.target).userSelect === "text",
      };
      targetY = window.scrollY;
    }

    function move(event: PointerEvent) {
      if (!gesture || event.pointerId !== gesture.id) return;
      if (event.buttons !== 1) {
        stop();
        return;
      }
      const delta = gesture.y - event.clientY;
      if (!gesture.active) {
        const sideways = Math.abs(event.clientX - gesture.x);
        // On copyable text, dragging along a line selects it instead.
        if (gesture.selectable && sideways >= 6 && sideways > Math.abs(delta)) {
          gesture = null;
          return;
        }
        if (Math.abs(delta) < 6) return;
      }
      gesture.active = true;
      suppressClick = true;
      root.dataset.dragScrolling = "true";
      document.getSelection()?.removeAllRanges();
      event.preventDefault();
      targetY = Math.max(
        0,
        Math.min(root.scrollHeight - root.clientHeight, targetY + delta),
      );
      if (reducedMotion.matches) {
        window.scrollTo({ top: targetY, behavior: "instant" });
      } else if (!frame) {
        frame = requestAnimationFrame(animate);
      }
      gesture.y = event.clientY;
    }

    function click(event: MouseEvent) {
      if (!suppressClick || event.detail === 0) return;
      suppressClick = false;
      event.preventDefault();
      event.stopImmediatePropagation();
    }

    document.addEventListener("pointerdown", down);
    document.addEventListener("pointermove", move, { passive: false });
    document.addEventListener("pointerup", release);
    document.addEventListener("pointercancel", stop);
    document.addEventListener("click", click, true);
    window.addEventListener("blur", stop);
    document.addEventListener("wheel", stop, { passive: true });
    document.addEventListener("keydown", stop);
    document.addEventListener("visibilitychange", stop);
    root.addEventListener("pointerleave", stop);
    return () => {
      stop();
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", release);
      document.removeEventListener("pointercancel", stop);
      document.removeEventListener("click", click, true);
      window.removeEventListener("blur", stop);
      document.removeEventListener("wheel", stop);
      document.removeEventListener("keydown", stop);
      document.removeEventListener("visibilitychange", stop);
      root.removeEventListener("pointerleave", stop);
    };
  }, []);
  return null;
}
