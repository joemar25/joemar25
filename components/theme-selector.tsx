"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import {
  normalizeTheme,
  themeChangeEvent,
  themeStorageKey,
} from "@/lib/theme.mjs";

// Menu order, with the letter that jumps to each item.
const shortcuts = ["s", "v", "p"];

function subscribe(listener: () => void) {
  function storage(event: StorageEvent) {
    if (event.key === themeStorageKey || event.key === null) {
      document.documentElement.dataset.theme = normalizeTheme(event.newValue);
      window.dispatchEvent(new Event(themeChangeEvent));
    }
  }
  window.addEventListener(themeChangeEvent, listener);
  window.addEventListener("storage", storage);
  return () => {
    window.removeEventListener(themeChangeEvent, listener);
    window.removeEventListener("storage", storage);
  };
}

function changeTheme(value: string) {
  const theme = normalizeTheme(value);
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    /* The selection still works for this page when storage is blocked. */
  }
  window.dispatchEvent(new Event(themeChangeEvent));
}

export function ThemeSelector() {
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = useRef<(HTMLElement | null)[]>([]);
  const menuId = useId();
  const theme = useSyncExternalStore(
    subscribe,
    () => normalizeTheme(document.documentElement.dataset.theme),
    () => "vice",
  );

  useEffect(() => {
    if (!open) return;
    options.current[focusedIndex]?.focus({ preventScroll: true });
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target))
        setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open, focusedIndex]);

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setFocusedIndex(
        open
          ? (focusedIndex + direction + shortcuts.length) % shortcuts.length
          : direction === 1
            ? 0
            : shortcuts.length - 1,
      );
      setOpen(true);
    } else if (open && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (open && (event.key === "Home" || event.key === "End")) {
      event.preventDefault();
      setFocusedIndex(event.key === "Home" ? 0 : shortcuts.length - 1);
    } else if (open && shortcuts.includes(event.key.toLowerCase())) {
      event.preventDefault();
      setFocusedIndex(shortcuts.indexOf(event.key.toLowerCase()));
    }
  }

  return (
    <div
      className="theme-picker"
      ref={root}
      onKeyDown={keyboard}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        className="theme-trigger"
        ref={trigger}
        aria-label="Website theme"
        aria-describedby={`${menuId}-value`}
        title="Change color theme"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          setFocusedIndex(0);
          setOpen(!open);
        }}
      >
        <span className="theme-current-swatch" aria-hidden="true" />
        <span>Theme</span>
        <span className="visually-hidden" id={`${menuId}-value`}>
          {theme === "vice" ? "Vice City" : "Sage"}
        </span>
        <svg
          className="theme-chevron"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="m3 4.5 3 3 3-3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div
        className="theme-menu"
        id={menuId}
        role="menu"
        aria-label="Color appearance"
        hidden={!open}
      >
        {(
          [
            { value: "sage", label: "Sage", description: "Original · natural" },
            {
              value: "vice",
              label: "Vice City",
              description: "Neon · pink & cyan",
            },
          ] as const
        ).map((option, index) => (
          <button
            type="button"
            className="theme-option"
            key={option.value}
            ref={(element) => {
              options.current[index] = element;
            }}
            role="menuitemradio"
            aria-checked={theme === option.value}
            data-theme-value={option.value}
            tabIndex={-1}
            onClick={() => {
              changeTheme(option.value);
              close();
            }}
          >
            <span
              className="theme-preview"
              data-preview={option.value}
              aria-hidden="true"
            />
            <span className="theme-option-copy">
              <strong>{option.label}</strong>
              <span>{option.description}</span>
            </span>
            <span className="theme-check" aria-hidden="true">
              {theme === option.value ? "✓" : ""}
            </span>
          </button>
        ))}
        <Link
          className="theme-option theme-option-plain"
          href="/plain"
          ref={(element) => {
            options.current[2] = element;
          }}
          role="menuitem"
          tabIndex={-1}
          onClick={() => setOpen(false)}
        >
          <span
            className="theme-preview"
            data-preview="plain"
            aria-hidden="true"
          />
          <span className="theme-option-copy">
            <strong>Plain view</strong>
            <span>One page, just the facts</span>
          </span>
        </Link>
      </div>
    </div>
  );
}
