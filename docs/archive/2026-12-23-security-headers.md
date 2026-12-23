# Security headers and Django removal — 2026-12-23

Owner request: remove the unused Django source and harden the website.

## Findings

- No credentials found in current tracked files by pattern scan. `.env` is ignored, was never committed, and was empty.
- Public Git history contained a 2023 Django SQLite database (one superuser record with a password hash, one session) and old hardcoded Django secret keys. The owner approved a history rewrite, pushed to `main` and eight Dependabot branches on 2026-12-23. Final files, authors, dates and messages were unchanged; commit IDs from May 2023 onward changed, so older IDs cited in archives are historical. Closed pull requests 6 and 7, direct old commit IDs and two forks still expose the data. Owner must still change any reused password and any secret still in use.

## Changes

- Deleted `archive/django/` and its ignore entries. Its only ignored files were Python caches and a 0-byte database.
- `proxy.ts`: fresh nonce per request and a Content Security Policy without inline script permission. Style attributes stay allowed because `next/image` and React emit them.
- `next.config.ts`: HSTS, frame denial, nosniff, referrer, opener and permissions policies. Signed download routes keep `no-referrer`; global config headers had overridden it during review, so the smoke test now asserts it.
- CI fails on high-severity advisories in production dependencies.

## Limits

- Pages now render per request instead of being prerendered, which the nonce requires.
- Host/WAF rate limits, HTTPS and access-log redaction remain deployment settings; see [resume delivery](../development/resume.md).

## Verification

- Isolated copy of the working tree: format, docs, profile, lint, 34 tests, build, trace check, types, production dependency audit and production smoke test passed.
- Desktop Chrome on local production builds: home, projects, about, contact and a project page rendered with styles and no policy violations during navigation. The Turnstile widget completed with Cloudflare's test key, and an injected inline event handler was blocked.
- Not checked: mobile viewport, real email delivery, video embeds (none published) and a deployed host.
