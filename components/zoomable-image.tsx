"use client";

import {
  useRef,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";

const grow = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * A picture that grows from its place on the page to fill the screen.
 * The trigger stays a link so grabbing it still scrolls the page, and so the
 * picture can be opened in a new tab or without JavaScript.
 */
export function ZoomableImage({
  href,
  title,
  ratio,
  narrowRatio = ratio,
  large,
  children,
}: {
  href: string;
  title: string;
  ratio: number;
  narrowRatio?: number;
  large: ReactNode;
  children: ReactNode;
}) {
  const link = useRef<HTMLAnchorElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const exit = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);

  function animate(opening: boolean) {
    const box = dialog.current!;
    const picture = frame.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Continue from wherever an interrupted animation had reached.
    const now = {
      transform: getComputedStyle(picture).transform,
      opacity: getComputedStyle(picture).opacity,
      shade: getComputedStyle(box).backgroundColor,
    };
    for (const animation of box.getAnimations({ subtree: true }))
      animation.cancel();
    const shade = getComputedStyle(box).backgroundColor;
    const from = link.current!.getBoundingClientRect();
    const to = picture.getBoundingClientRect();
    const small = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
    const timing: KeyframeAnimationOptions = {
      duration: still ? 100 : opening ? 360 : 240,
      easing: still ? "linear" : grow,
      fill: opening ? "none" : "forwards",
    };
    box.animate(
      {
        backgroundColor: opening
          ? ["transparent", shade]
          : [now.shade, "transparent"],
      },
      timing,
    );
    exit.current!.animate({ opacity: opening ? [0, 1] : [1, 0] }, timing);
    return picture.animate(
      still
        ? { opacity: opening ? [0, 1] : [Number(now.opacity), 0] }
        : { transform: opening ? [small, "none"] : [now.transform, small] },
      timing,
    );
  }

  function open(event: MouseEvent) {
    // Ctrl, Shift or Command keep the browser's own "open in a new tab".
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    if (dialog.current!.open) return;
    // Show the picture already on the page while the larger one loads.
    const shown = link.current!.querySelector("img")?.currentSrc;
    frame.current!.style.backgroundImage = shown
      ? `url(${JSON.stringify(shown)})`
      : "";
    closing.current = false;
    dialog.current!.showModal();
    animate(true);
  }

  function close() {
    if (closing.current || !dialog.current!.open) return;
    closing.current = true;
    animate(false).onfinish = () => dialog.current?.close();
  }

  function closed() {
    closing.current = false;
    for (const animation of dialog.current!.getAnimations({ subtree: true }))
      animation.cancel();
  }

  return (
    <>
      <a
        ref={link}
        className="media-image-link"
        href={href}
        aria-haspopup="dialog"
        onClick={open}
      >
        {children}
        <span className="media-zoom-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
          </svg>
          <span className="visually-hidden">View larger</span>
        </span>
      </a>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={title}
        data-no-drag-scroll
        style={
          { "--ratio": ratio, "--narrow-ratio": narrowRatio } as CSSProperties
        }
        onClick={close}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={closed}
      >
        <div className="lightbox-stage">
          <div ref={frame} className="lightbox-frame">
            {large}
          </div>
          <button
            ref={exit}
            type="button"
            className="lightbox-close"
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      </dialog>
    </>
  );
}
