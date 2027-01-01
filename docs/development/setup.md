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

Run `npm run links:check` against that production server to crawl reachable HTML links, local fragments, images/source sets, scripts, styles and CSS `url()` assets. It follows query-filter links and redirects, deduplicates requests and fails on missing destinations or unsuccessful checks. CI runs this local audit after building. Set `PORTFOLIO_TEST_ORIGIN` to check a different server.

`npm run links:external` also checks external destinations from the rendered site and profile README with timed GET requests. It reports 404/410 as broken, and blocked requests, other errors or timeouts as unverified; both fail the audit until reviewed. External checks stay outside CI because third-party availability and bot restrictions are variable. These checks do not verify email delivery, client-only navigation, external application features or external fragment targets. The [January 1 link audit](../archive/2027-01-01-link-audit.md) records current results and launch limitations.

## Structure and content

- `app/`: homepage, about, projects and project detail pages, engineering notes and article pages, contact, metadata, and 404.
- `components/`: shared presentation components.
- `content/projects/` and `content/articles/`: Markdown with frontmatter. Only `published: true` files are included in public routes.
- `lib/`: public profile data, shared tools, and build-time content loading. Edit your name, role, statement, background, focus areas, AI practices, location, contact details and links only in `lib/profile.mjs`; the designed pages and Plain view both read it, and a test rejects hardcoded copies; edit tools/featured skills in `lib/toolbox.mjs`. After changing either file, run `npm run profile:sync` to update the README introduction and toolbox.
- `public/`: public assets only. Never put confidential evidence here.
- `tests/`: publication and content validation checks.
- `.github/workflows/ci.yml`: lint, content tests, production build, and type checking.

A content file needs `title`, `summary`, `category`, and an explicit `published` boolean. Projects may include an HTTPS GitHub `repository` URL. An optional HTTPS `demo` requires `demoStatus` (`reachable` or `unverified`) and a quoted ISO `checked` date. Availability means the landing page responded, not that authentication or application features passed. Filenames become lowercase, hyphenated slugs. Content changes require a rebuild. Markdown is rendered without raw HTML or executable MDX.

Published project overviews use the prior README, supplied conversation, observed public pages, and selected source-file reviews. See the [project and icon audit](../archive/2026-12-08-project-icons.md) for landing-page checks and the [content development review](../archive/2026-12-08-content-development.md) for pinned source evidence and limitations. Runtime behavior, security, and production outcomes are not established by source inspection. The [authoring contract](../content/authoring.md) covers classification, contribution, media, metrics, and disclosure approval. Unpublished structures are excluded from website routes but remain visible in a public repository; keep sensitive evidence outside it.

## Current work

[The authoritative backlog](../BACKLOG.md) maps all work requested in [convo.md](../source/convo.md), including blocked evidence, external account work, and deferred enhancements. [decisions.md](../architecture/decisions.md) records current architectural decisions. Historical phase numbers in the conversation are not execution order.

Experience, credentials, and the approved résumé PDF await verified owner content. Career-targeting and relocation copy is excluded from public pages per owner direction. The [email-first resume flow](resume.md) is implemented; delivery stays unavailable until its private PDF and environment configuration are supplied. There are no fabricated dates, qualifications or metrics. Engineering articles have an honest empty state until content is approved.

## Django retirement and deployment

The retired Django source was deleted on 2026-12-23 at the owner's request; it remains only in Git history. An installed Django deployment or its data has not been changed. No write/admin routes are carried forward.

The previous profile README is [archived here](../archive/profile-readme-before-nextjs.md). Import this repository into a Next.js hosting service only after the launch checks in the backlog; publishing is a separate action. A standalone Node server is also supported with `npm start`.

## Maintenance tooling

Use `npm run check` for formatting, documentation policy, lint, content/tooling tests, build and route types. `npm run format` formats maintained source and guides; the profile README and historical archives are intentionally excluded. Graphify is an optional isolated tool with [its own setup](../tools/graphify.md). [Agent workflow](../agents/workflow.md) and [architecture](../architecture/overview.md) define maintenance boundaries. CI runs the checks; Dependabot opens reviewed dependency update proposals and never merges or deploys them.
