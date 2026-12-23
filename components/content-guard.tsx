"use client";

import { useEffect } from "react";

export function ContentGuard() {
  useEffect(() => {
    function preventContentCopy(event: Event) {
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

    const events = ["copy", "cut", "selectstart"];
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
