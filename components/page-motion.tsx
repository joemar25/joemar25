"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function PageMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = root.current;
    if (!content) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;

    const reset = () => {
      observer?.disconnect();
      for (const animation of animations) animation.cancel();
      animations.clear();
      if (preference.matches) return;

      observer = new IntersectionObserver(
        (entries) => {
          let stagger = 0;
          for (const entry of entries) {
            if (!entry.isIntersecting || preference.matches) continue;
            observer?.unobserve(entry.target);
            if (entry.target.contains(document.activeElement)) continue;
            const animation = entry.target.animate(
              [
                { opacity: 0, translate: "0 18px" },
                { opacity: 1, translate: "0 0" },
              ],
              {
                duration: 520,
                delay: Math.min(stagger++, 3) * 65,
                fill: "backwards",
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              },
            );
            animations.add(animation);
            animation.finished.then(
              () => animations.delete(animation),
              () => animations.delete(animation),
            );
          }
        },
        { rootMargin: "0px 0px -24px 0px", threshold: 0 },
      );
      // Entry motion handles the initial viewport. Reveal later sections once;
      // content remains visible if JavaScript is unavailable or interrupted.
      for (const element of content.querySelectorAll(
        ".section-heading, .project-card, .about-band, .skills-section, .contact-band, .prose > h2, .toolbox > div",
      )) {
        if (element.getBoundingClientRect().top >= window.innerHeight - 24)
          observer.observe(element);
      }
    };

    reset();
    // Finish rather than remove the CSS entry animation: removing it on focus
    // makes the browser replay it, blinking the page, when focus leaves.
    function finishEntry() {
      for (const animation of content!.getAnimations({ subtree: true })) {
        if (
          animation instanceof CSSAnimation &&
          animation.animationName === "page-arrive"
        )
          animation.finish();
      }
    }
    if (content.contains(document.activeElement)) finishEntry();
    function showFocused(event: FocusEvent) {
      if (!(event.target instanceof Node)) return;
      finishEntry();
      for (const animation of animations) {
        const target = (animation.effect as KeyframeEffect | null)?.target;
        if (target instanceof Element && target.contains(event.target))
          animation.cancel();
      }
    }
    content.addEventListener("focusin", showFocused);
    preference.addEventListener("change", reset);
    return () => {
      content.removeEventListener("focusin", showFocused);
      observer?.disconnect();
      for (const animation of animations) animation.cancel();
      preference.removeEventListener("change", reset);
    };
  }, [pathname]);

  return (
    <div className="page-content" ref={root} key={pathname}>
      {children}
    </div>
  );
}
