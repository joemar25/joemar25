"use client";
import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";
type Turnstile = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
export function ResumeForm({ siteKey }: { siteKey: string }) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const challenge = useRef("");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");
  const turnstile = () =>
    (window as Window & { turnstile?: Turnstile }).turnstile;
  useEffect(
    () => () => {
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
      <form className="resume-form" onSubmit={submit} aria-busy={busy}>
        <label htmlFor="resume-email">Your email address</label>
        <input
          id="resume-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          aria-describedby="resume-privacy"
          disabled={busy || sent}
        />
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
            disabled={busy || sent}
          />
          <span>I agree to receive the requested resume by email.</span>
        </label>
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
