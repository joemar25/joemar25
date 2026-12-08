# Architecture and folder contracts

The application is a content-driven Next.js App Router portfolio. Keep standard framework folders at the root; a `src/` relocation offers no additional boundary for this project.

| Folder/file                              | Responsibility                                     | Boundary                                                                              |
| ---------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `app/`                                   | Routes, metadata, layout and styles                | Compose components and public content; server components by default                   |
| `components/`                            | Shared presentation                                | Receive data through props; do not depend on route files                              |
| `lib/`                                   | Public profile, server content and resume delivery | No dependency on routes/components; filesystem and credentials stay on the server     |
| `content/projects/`, `content/articles/` | Public-safe Markdown                               | Explicit `published: true` required; private evidence never belongs in the repository |
| `public/`                                | Browser-accessible assets                          | Anything here is public; no tool output, drafts or credentials                        |
| `tests/`                                 | Publication contracts and production smoke checks  | Test observable behavior and failure modes                                            |
| `scripts/`                               | Small deterministic development tools              | No app runtime dependency on these tools                                              |
| `tools/`                                 | Pinned development-tool requirements               | Graphify is a separate Python tool, not a website backend                             |
| `.tools/`                                | Ignored local Graphify environment                 | Recreate from the tooling lock; never commit or deploy                                |
| `.agents/skills/`                        | Discoverable local skill entrypoints               | Canonical procedures live in `docs/agents/` and `docs/tools/`                         |
| `.github/`                               | CI, dependency update proposals, PR entrypoint     | Read-only CI permissions; updates are reviewed, never auto-merged                     |
| `docs/`                                  | All maintained engineering documentation           | Single backlog, linked archives, no competing task lists                              |
| `README.md`                              | GitHub profile presentation                        | Showcase the person and work; development instructions live in docs                   |
| `AGENTS.md`                              | Agent discovery and framework-generated notices    | Read `docs/agents/workflow.md`; retain Next.js generated blocks                       |
| `archive/`                               | Preserved retired source                           | No imports into the live site; no publishing as public assets                         |

```mermaid
flowchart LR
  routes[app routes] --> ui[components]
  routes --> profile[lib/profile.ts]
  routes --> loader[lib/content.mjs]
  loader --> content[content Markdown]
  tools[scripts + isolated tooling] --> graph[docs/generated/graphify]
  agents[agent entrypoints] --> guides[docs guides + backlog]
```

## Change boundaries

Put route-specific code beside its route; share only when a real second consumer exists. Keep content loading outside reusable UI. Add client components only for actual browser interactions. Do not introduce a database, API layer, generic service/repository framework, or monorepo packages without a concrete requirement.

Before changing framework behavior, read the installed version's guide under `node_modules/next/dist/docs/`. Repository code/tests are the current implementation; the graph is a navigation aid. Validate graph freshness and inspect actual files before editing. Framework or dependency updates require behavior checks, not just a successful install.

Current content publication rules are in [decisions](decisions.md). Development commands and content fields are in [setup](../development/setup.md). [Agent workflow](../agents/workflow.md) defines review and evidence. Historical implementation and data-inventory limitations remain linked from the [backlog](../BACKLOG.md).
