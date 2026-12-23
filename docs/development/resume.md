# Resume delivery and confidentiality

Only the exact server environment value `RESUME_DOWNLOAD=true` enables résumé access. False, missing or invalid values hide all résumé links and return 404 for `/resume`, `POST /api/resume` and `/resume-file/download`, including existing emailed links. Query parameters cannot enable access. Restart/redeploy the server after changing host environment configuration. The current local `.env` remains disabled.

When enabled, the homepage, Contact and footer link to `/resume`. Visitors enter an email address, consent to the requested transactional email, and complete Cloudflare Turnstile. `POST /api/resume` verifies the challenge on the server and asks Resend to send an expiring PDF download link. Only that emailed signed link grants access to `/resume-file/download?token=…`. No download URL is returned to the form.

## Configuration

Copy `.env.example` to ignored `.env` and fill the values privately, or set them in the host's secret environment configuration. Do not paste actual credentials into source, documentation, logs or chat.

| Variable                 | Purpose                                                                                                                                                                                      |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESUME_DOWNLOAD`        | Exact `true` enables the page and delivery routes. Defaults to disabled for every other value. This is separate from PDF/provider readiness.                                                 |
| `RESUME_SITE_URL`        | Canonical website origin, e.g. `https://your-domain.example`; no path, credentials or query. HTTPS required in production.                                                                   |
| `RESUME_FILE_PATH`       | Path to the approved PDF, outside `public/`. The example uses ignored `private/resume.pdf`. Maximum 5 MiB.                                                                                   |
| `RESUME_DOWNLOAD_SECRET` | Random secret of at least 32 characters. Generate with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` and store privately. Rotation revokes existing links. |
| `RESEND_API_KEY`         | Sending-only Resend API key; server-only.                                                                                                                                                    |
| `RESUME_EMAIL_FROM`      | Sender on a Resend-verified domain; recipients will see this address.                                                                                                                        |
| `TURNSTILE_SITE_KEY`     | Intentionally public widget identifier, passed to the form.                                                                                                                                  |
| `TURNSTILE_SECRET_KEY`   | Server-only verification secret.                                                                                                                                                             |

Configure the Turnstile widget for the canonical hostname. The server verifies hostname and the `resume` action as well as challenge success. Match the browser origin to `RESUME_SITE_URL`; redirect aliases at the host. Local development permits HTTP only for localhost/127.0.0.1 outside production. Do not enable test Turnstile credentials on a deployed site.

Mount the approved PDF privately on the production server. Git ignores `private/`, so a deployment from Git will not include it automatically; configure the mount separately. A standalone package needs that file available at runtime. The application refuses missing, invalid or publicly located PDFs and displays an unavailable state until configuration and the PDF are present. Never place private files under `public/`; they would be directly accessible regardless of route checks.

## Privacy and operational boundaries

Secrets are read only by the server boundary in `lib/resume-server.ts`. Do not use `NEXT_PUBLIC_` for credentials or render them into pages; putting a value in `.env` does not keep it secret if the application displays it. The widget site key, public name, skills, professional profile links and both owner-approved Contact email addresses are intentionally visible. Existing GitHub README/history, historical sources, prior deployments and external accounts have not been purged or audited by this change.

The application does not store or log submitted email addresses. Resend processes recipients and message bodies, and Cloudflare processes the security check; provider-side retention still applies. Review provider retention and your privacy notice before launch. Consent is limited to delivering this resume and does not enroll recipients in marketing.

Resend idempotency uses an opaque recipient-derived key and a stable body per UTC hour, avoiding duplicate emails within that hour across server instances. Requests around an hour boundary can send two emails. This is not a global rate limiter; configure host/WAF request and spending limits before public launch. Server-validated Turnstile is mandatory and has no permissive bypass.

Signed links contain no plaintext email, expire one to two hours after creation, and can be reused or forwarded until expiry. Downloaded files can be copied. This flow confirms access to the inbox through the emailed link; it does not authenticate a recruiter or make distributed resumes confidential. Use a resume approved for distribution.

Responses disable caching. Configure hosting/proxy access logs to redact the `token` query string; access-log retention lies outside application control. No provider response, recipient or token is logged by application code. A successful form response means the provider accepted the email, not confirmed inbox delivery. Monitor delivery/bounces privately in the provider dashboard.

Implementation follows [Resend email sending](https://resend.com/docs/api-reference/emails/send-email), [idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys) and [Cloudflare server verification](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) documentation. Focused tests use synthetic PDF bytes and mocked providers, never actual recipients. Live sender, challenge, delivery, PDF accessibility and desktop/mobile acceptance remain owner configuration checks under [PORT-009](../BACKLOG.md).
