"use client";
import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";
type Turnstile = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
const errors = {
  email: "Enter an email address in the format you@example.com.",
  consent: "Check this box so the resume can be sent to you.",
};
export function ResumeForm({ siteKey }: { siteKey: string }) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const challenge = useRef("");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState({ email: false, consent: false });
  const announcer = useRef<HTMLParagraphElement>(null);
  const announceTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const turnstile = () =>
    (window as Window & { turnstile?: Turnstile }).turnstile;
  useEffect(
    () => () => {
      clearTimeout(announceTimer.current);
      if (widget.current !== null) {
        turnstile()?.remove(widget.current);
        widget.current = null;
      }
    },
    [],
  );
  function initialize() {
    if (!container.current || widget.current !== null) return;
    widget.current =
      turnstile()?.render(container.current, {
        sitekey: siteKey,
        action: "resume",
        size: "flexible",
        callback: (token: string) => {
          challenge.current = token;
          setReady(true);
        },
        "expired-callback": () => {
          challenge.current = "";
          setReady(false);
        },
        "error-callback": () => {
          challenge.current = "";
          setReady(false);
          setMessage(
            "The security check couldn’t load. Please reload this page and try again.",
          );
        },
      }) ?? null;
  }
  // Errors follow :user-invalid, so they appear only after the visitor leaves or
  // submits a field, and aria-invalid/aria-describedby match what is on screen.
  function sync(field: EventTarget, announce: boolean) {
    if (!(field instanceof HTMLInputElement)) return;
    const name = field.name as keyof typeof invalid;
    if (!(name in invalid)) return;
    let isInvalid = false;
    try {
      isInvalid = field.matches(":user-invalid");
    } catch {
      return;
    }
    if (invalid[name] === isInvalid) return;
    clearTimeout(announceTimer.current);
    if (announcer.current) announcer.current.textContent = "";
    if (announce && isInvalid) {
      const label = name === "email" ? "Your email address" : "Consent";
      const text = errors[name];
      // Wait until the screen reader has read the next focused control.
      announceTimer.current = setTimeout(() => {
        if (announcer.current)
          announcer.current.textContent = `${label}: Error: ${text}`;
      }, 500);
    }
    setInvalid((current) => ({ ...current, [name]: isInvalid }));
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !ready) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          consent: data.get("consent") === "on",
          challenge: challenge.current,
        }),
        signal: AbortSignal.timeout(30000),
      });
      const result = await response.json();
      setMessage(result.message || "Please try again later.");
      if (response.ok) {
        setSent(true);
        form.reset();
      }
    } catch {
      setMessage(
        "We couldn’t confirm your request. Check your inbox before trying again.",
      );
    } finally {
      setBusy(false);
      setReady(false);
      challenge.current = "";
      if (widget.current !== null) turnstile()?.reset(widget.current);
    }
  }
  return (
    <>
      <form
        className="resume-form"
        onSubmit={submit}
        aria-busy={busy}
        onBlur={(event) => sync(event.target, true)}
        onChange={(event) =>
          sync(event.target, event.target.type === "checkbox")
        }
        onReset={() =>
          setTimeout(() => setInvalid({ email: false, consent: false }))
        }
      >
        <label htmlFor="resume-email">Your email address</label>
        <input
          id="resume-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          onInvalid={(event) => sync(event.target, false)}
          aria-invalid={invalid.email}
          aria-describedby={
            invalid.email
              ? "resume-privacy resume-email-error"
              : "resume-privacy"
          }
          disabled={busy || sent}
        />
        <p id="resume-email-error" className="field-error">
          <span role="img" aria-label="Error">
            ⚠
          </span>{" "}
          {errors.email}
        </p>
        <p id="resume-privacy">
          Your email is used to send this resume through our email provider,
          Resend. Cloudflare Turnstile checks this form for abuse. This request
          does not subscribe you to marketing emails.
        </p>
        <label className="resume-consent">
          <input
            name="consent"
            type="checkbox"
            required
            onInvalid={(event) => sync(event.target, false)}
            aria-invalid={invalid.consent}
            aria-describedby={
              invalid.consent ? "resume-consent-error" : undefined
            }
            disabled={busy || sent}
          />
          <span>I agree to receive the requested resume by email.</span>
        </label>
        <p id="resume-consent-error" className="field-error">
          <span role="img" aria-label="Error">
            ⚠
          </span>{" "}
          {errors.consent}
        </p>
        <div ref={container} />
        <button
          className="button"
          type="submit"
          disabled={!ready || busy || sent}
        >
          {busy
            ? "Sending…"
            : sent
              ? "Request received"
              : "Email me the download link"}
        </button>
        <noscript>
          Enable JavaScript to complete the security check and request the
          resume.
        </noscript>
        <p className="visually-hidden" aria-live="polite" ref={announcer} />
        <p role="status" aria-live="polite">
          {message || "Complete the security check to send your request."}
        </p>
      </form>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={initialize}
        onError={() =>
          setMessage(
            "The security check couldn’t load. Please reload this page and try again.",
          )
        }
      />
    </>
  );
}
