# Development setup

## Run locally

This repository now runs a content-driven Next.js portfolio using App Router, TypeScript, Tailwind CSS, and Markdown. No database, Django process, authentication, or CMS is required.

Requirements: Node.js 22.14 or newer and npm. Versions are locked in `package-lock.json`.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Production: `npm run build` followed by `npm start`.

```sh
npm run lint
npm test
npm run build
npm run typecheck
```

With the production server running, `node tests/smoke.mjs` checks public routes, metadata, unknown slugs and retired admin/editor endpoints. [Latest local verification](../archive/2026-12-08-nextjs-migration.md) records passing automated checks and remaining visual/tooling limitations.

## Structure and content

- `app/`: homepage, about, projects and project detail pages, engineering notes and article pages, contact, metadata, and 404.
- `components/`: shared presentation components.
- `content/projects/` and `content/articles/`: Markdown with frontmatter. Only `published: true` files are included in public routes.
- `lib/`: public profile data, shared tools, and build-time content loading. Edit contact/positioning in `lib/profile.ts`; edit tools/featured skills in `lib/toolbox.mjs`, then run `npm run profile:sync`.
- `public/`: public assets only. Never put confidential evidence here.
- `tests/`: publication and content validation checks.
- `.github/workflows/ci.yml`: lint, content tests, production build, and type checking.

A content file needs `title`, `summary`, `category`, and an explicit `published` boolean. Projects may include an HTTPS GitHub `repository` URL. An optional HTTPS `demo` requires `demoStatus` (`reachable` or `unverified`) and a quoted ISO `checked` date. Availability means the landing page responded, not that authentication or application features passed. Filenames become lowercase, hyphenated slugs. Content changes require a rebuild. Markdown is rendered without raw HTML or executable MDX.

Published project overviews use the prior README, supplied conversation, observed public pages, and selected source-file reviews. See the [project and icon audit](../archive/2026-12-08-project-icons.md) for landing-page checks and the [content development review](../archive/2026-12-08-content-development.md) for pinned source evidence and limitations. Runtime behavior, security, and production outcomes are not established by source inspection. The [authoring contract](../content/authoring.md) covers classification, contribution, media, metrics, and disclosure approval. Unpublished structures are excluded from website routes but remain visible in a public repository; keep sensitive evidence outside it.

## Current work

[The authoritative backlog](../BACKLOG.md) maps all work requested in [convo.md](../source/convo.md), including blocked evidence, external account work, and deferred enhancements. [decisions.md](../architecture/decisions.md) records current architectural decisions. Historical phase numbers in the conversation are not execution order.

Experience, credentials, and the approved résumé PDF await verified owner content. Career-targeting and relocation copy is excluded from public pages per owner direction. The [email-first resume flow](resume.md) is implemented; delivery stays unavailable until its private PDF and environment configuration are supplied. There are no fabricated dates, qualifications or metrics. Engineering articles have an honest empty state until content is approved.

## Django retirement and deployment

`archive/django/` preserves the prior source, including pre-existing local edits to settings, requirements, and the environment example. It is not imported or served by Next.js. The existing local `.env`, `.venv`, ignored profile JSON, database files, and media were not migrated or removed. An installed Django deployment or its data has not been changed. Any existing blog data needs an inventory and reviewed content export before decommissioning that deployment; no write/admin routes are carried forward.

The previous profile README is [archived here](../archive/profile-readme-before-nextjs.md). Never deploy the source archive as public static assets. Import this repository into a Next.js hosting service only after the launch checks in the backlog; publishing is a separate action. A standalone Node server is also supported with `npm start`.

## Maintenance tooling

Use `npm run check` for formatting, documentation policy, lint, content/tooling tests, build and route types. `npm run format` formats maintained source and guides; the profile README and historical archives are intentionally excluded. Graphify is an optional isolated tool with [its own setup](../tools/graphify.md). [Agent workflow](../agents/workflow.md) and [architecture](../architecture/overview.md) define maintenance boundaries. CI runs the checks; Dependabot opens reviewed dependency update proposals and never merges or deploys them.
