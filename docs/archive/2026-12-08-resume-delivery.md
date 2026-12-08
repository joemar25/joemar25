# PORT-009 — private resume delivery implementation

2026-12-08. User prioritized confidentiality and an email-first resume download over blocked career-content work. PORT-009 remains Partial; actual PDF, live delivery and visual acceptance are unresolved in the [authoritative backlog](../BACKLOG.md). No fixing commit/PR, push or deployment was created.

Previously: a hardcoded personal email rendered on `/contact`; no resume route, PDF or email automation. Existing Next.js migration/tooling edits were preserved. Recent local commits concerned the profile README. Graphify was refreshed and its scoped `profile` query inspected before edits; implementation was checked against source and installed Next.js route/environment guides.

Implemented: homepage resume button, contact/footer links, `/resume` form with consent and explicit unavailable/loading/success/error states; server-only configuration; private PDF validation; server-verified Turnstile hostname/action; Resend transactional sends with per-recipient UTC-hour idempotency; HMAC-signed one-to-two-hour links at `/resume-file/download`; attachment/no-store/no-referrer responses; input/body limits and generic error handling. The form never receives the signed URL. Removed the personal email from active application profile/contact source. Ignored environment files and private PDFs are excluded from graph/format/docs tooling. Public name/skills/profile links remain intentional; no claim that historical source or public account data was purged.

Configuration and supported limits: [resume delivery guide](../development/resume.md). No actual PDF was fabricated or private credentials read/changed. Provider requests in tests are mocked; no actual recipient was contacted. Unconfigured production routes fail closed, and the page shows an honest unavailable message. Provider retention, host access-log redaction, WAF/spending limits and private production file mount require owner configuration. Signed links can be forwarded and downloaded PDFs can be copied.

## Verification

- `npm test`: 20/20 passed on the updated shared working tree, including eight synthetic resume suites: configuration failures, token forgery/expiry, origin/input/consent rejection, challenge rejection, provider payload/idempotency, provider failures, attachment/cache headers, and missing/invalid/public PDFs.
- `npm run lint`: passed.
- `npm run build`: passed; `/resume`, `/api/resume` and `/resume-file/download` are dynamic server routes.
- `npm run typecheck`: passed.
- `npm run docs:check`: passed (33 Markdown files at the final check).
- `git -c safe.directory=… check-ignore .env.local private/resume.pdf`: both paths ignored. Git ownership override was command-scoped; global trust settings were not changed.
- Source search of `app`, `components`, `lib` found no personal email/mailto or `NEXT_PUBLIC_` secret/key references. This is a scoped source check, not a complete credential/history audit.
- `npm run format:check`: passed across the current shared working tree; focused formatting also passed for the resume implementation and related guides.
- `$env:PORTFOLIO_TEST_ORIGIN = 'http://127.0.0.1:3109'; node tests/smoke.mjs`: 24 HTTP checks passed against a production server, including `/resume`, the unavailable download without a token (503), and invalid resume submission (503). Configured valid-token downloads and sends were verified only with isolated fixtures/mocks. Shared build output changed during an earlier smoke run; restarting the server on the completed current build resolved that interference. Live configuration remains absent.

## Design critic

Source review completed; rendered desktop/mobile review pending. Browser setup reported no browser available; subsequent troubleshooting runtime was also unavailable. No browser screenshots, keyboard interactions or measured contrast are claimed.

Reviewed homepage/contact/footer entry points and form source. Fixed the resume entry point to use a visible secondary button in the homepage actions. Reused the portfolio typography/colors, wrapping actions and constrained form width. Added email/consent labels, input descriptions, keyboard focus indicators, 48px input/button targets, live status messages, busy/disabled states, challenge expiry/error handling, widget cleanup on navigation, JavaScript guidance and unavailable-content fallback. Host-supplied PDF accessibility and narrow/wide rendered interaction still require acceptance. Next action remains PORT-009 configuration and visual/live delivery checks; PORT-001 publication permission remains independently blocked.
