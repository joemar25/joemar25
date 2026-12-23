"use client";

import { useEffect } from "react";

export function ContentGuard() {
  useEffect(() => {
    function preventContentCopy(event: Event) {
      // Pages marked copyable allow selecting and copying, never dragging.
      if (
        event.type !== "dragstart" &&
        document.querySelector("[data-copyable]")
      )
        return;
      const target = event.target;
      const element =
        target instanceof Element
          ? target
          : target instanceof Node
            ? target.parentElement
            : null;

      if (
        element?.closest("input, textarea") ||
        (element instanceof HTMLElement && element.isContentEditable)
      ) {
        return;
      }

      event.preventDefault();
    }

    const events = ["copy", "cut", "selectstart", "dragstart"];
    for (const event of events) {
      document.addEventListener(event, preventContentCopy);
    }
    return () => {
      for (const event of events) {
        document.removeEventListener(event, preventContentCopy);
      }
    };
  }, []);

  return null;
}
