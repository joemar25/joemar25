# Public project selection clarification — December 9, 2026

Scope: PORT-004 visible explanation and PORT-001/011 publication selection. Supersedes pending private-project publication requests in the [earlier review](2026-12-09-ui-content-review.md). The [backlog](../BACKLOG.md) remains authoritative. No commit, push or deployment.

The owner clarified that private repositories intentionally remain unpublished and not all repositories should be shown. Added shared copy on Work and About: “This portfolio shows selected public projects. Some professional work remains private to respect confidentiality.” This explains the gap between broad capabilities and selected public examples without exposing private names, code, URLs or company details. Existing cards, featured selection and draft filtering are unchanged.

Updated current decisions, authoring contract and task records to preserve private-project exclusion. Prior evidence reviews do not authorize promotion of private projects. No GitHub requests or account enumeration performed for this clarification.

Source design-critic pass: the note is a normal paragraph within the existing Work introduction and About evidence section; semantic reading order and existing responsive typography are preserved. No new controls, styles, animations or navigation. Source review completed; rendered desktop/mobile review pending due to the previously observed browser attachment/network-policy limitation. No screenshot or browser interaction claimed.

Verification: `npm run format:check`, `npm run docs:check` (64 Markdown files), `npm run lint`, `npm test` (31 tests), `npm run build` (27 pages), `npm run typecheck`, and `npm run build:check` (13 manifests / 2,035 references, no private workspace paths) passed.

Production verification: `node node_modules/next/dist/bin/next start --port 3181`, then `$env:PORTFOLIO_TEST_ORIGIN='http://127.0.0.1:3181'; node tests/smoke.mjs` passed. Focused Node HTTP assertions also confirmed the explanation is a visible `<p>` on `/projects` and `/about`, with both private desktop names and repository URLs absent. All 16 unpublished project routes still return 404; catalog/featured selection remains 17/3. Server stopped after verification. These checks establish response content, not screenshot/viewport acceptance.

Remaining PORT-004 career facts and PORT-010 visual acceptance stay open. Next: PORT-010 rendered review when browser access is available; private repository publication is not a next action.
