# Project agent entrypoint

Read [docs/agents/workflow.md](docs/agents/workflow.md) before making changes. It contains the current architecture, tracking, verification and review rules. All maintained project documentation lives in [docs/](docs/README.md). The root README is Joemar's GitHub profile showcase.

Use [Graphify](docs/tools/graphify.md) for local code navigation when available and fresh. A [design-critic pass](docs/agents/design-critic.md) is required for every UI change without asking again. Do not claim rendered verification when browser tools are unavailable.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
