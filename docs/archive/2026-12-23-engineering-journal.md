# Engineering journal and environment naming — December 23, 2026

Scope: PORT-009 naming correction, PORT-013 personal journal publication and PORT-010 Engineering presentation. Earlier uncommitted changes preserved. Inspected working tree, current implementation/tests and local commits (`9bb3ea3`, `18906d0`); refreshed Graphify and inspected Engineering dependencies. Read installed Next.js metadata guidance. No commit, push, deployment, external promotion or account change.

## Current behavior and decisions

- Standardized the sole supported server switch to uppercase `RESUME_DOWNLOAD`. Updated the helper, synthetic tests, smoke queries, `.env.example`, current decisions and resume documentation. Renamed only that key in the ignored local `.env`, preserving its false value and all other settings. Lowercase input is not an enabling alias. The exact string `true` enables the feature; missing/invalid/false still disables page/API/download and hides links. This naming contract supersedes the lowercase key in [earlier implementation evidence](2026-12-23-resume-contact-about.md).
- Engineering was empty. It now presents a personal journal with a hero/principles panel, featured and standard article cards, estimated reading times, shareable topic filters, authored detail pages, related entries and contact links. Unknown/repeated topic parameters safely select the full published collection. Article metadata includes author, description, Open Graph article type and social sharing text. No production domain, canonical URL, traffic, search ranking or social impact is invented.
- The owner clarified that this personal site should not display code. The final three entries are **Build the whole experience**, **Choosing what to share**, and **Small details, real usability**. They describe personal reasoning, responsible disclosure and user experience, without code snippets, source paths, internal settings, company incidents or invented results. Updated the content contract and added a public-content check for that boundary. No abandoned tutorial files remain.
- The documentation checker now understands public website links inside content Markdown: real static pages and published entries with a matching dynamic route. Tests reject unknown routes, draft links and traversal. Filesystem documentation links retain existing validation.

## Source design critique

Reviewed the final layout and personal copy separately from implementation. Cards have one semantic link each, meaningful headings and visible focus; topic links have 44px targets and an active state. Prose remains bounded, cards stack on mobile, long text can wrap, and optional hover/focus motion is gated by reduced-motion preference. Ink text is used on accent/visual panels to preserve existing theme contrast pairs; brand-colored marks are large decorative elements. Removed code-oriented hero copy, terminal styling, code imagery and article code snippets after the owner's clarification. Public content discusses the work at an approachable personal level.

Browser attachment to the local Engineering route was retried and still failed with the desktop app network-policy error. No screenshots, viewport measurements, real keyboard/pointer interactions or live clipboard behavior were inspected. Source review completed; rendered desktop/mobile review pending.

## Verification

- `npm run lint` — passed.
- `npm test` — passed, 40/40; includes uppercase-only resume gating, code-free journal content and public-route documentation links.
- `npm run build` — passed, 30 pages generated including all three entries.
- `npm run typecheck` — passed.
- `npm run build:check` — passed, 14 trace manifests / 2,269 references.
- Disabled production server: `set RESUME_DOWNLOAD=false&& node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3181`; `set PORTFOLIO_TEST_ORIGIN=http://127.0.0.1:3181&& node tests/smoke.mjs` — full suite passed, including 404 resume routes, absent links, three article responses, metadata and topic filtering.
- Enabled production server: `set RESUME_DOWNLOAD=true&& node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3182`; `set PORTFOLIO_TEST_ORIGIN=http://127.0.0.1:3182&& set PORTFOLIO_TEST_RESUME_ENABLED=true&& node tests/smoke.mjs` — full suite passed; resume page/links available, delivery remains unavailable without live configuration. No emails sent. Servers stopped after checks.
- `npm run docs:check` — passed, 73 Markdown files. Focused `npx prettier --check` on changed source/tests/content/current docs and `git diff --check` — passed. Full `npm run format:check` still reports unrelated `.impeccable/hook.cache.json`; left untouched.

## Remaining acceptance

PORT-013 has three published-in-application personal entries; professional/incident stories still need approved experience and disclosure evidence. PORT-009 still needs an approved PDF and live delivery/form acceptance. PORT-010 needs rendered desktop/mobile and both-theme review of the journal, Contact and About interactions. Publishing/deployment remains separate. Next task: PORT-010 rendered review, then approved PORT-013 editorial expansion.
