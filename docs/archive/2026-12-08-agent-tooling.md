# PORT-016 — Agent tooling and documentation architecture

- Priority/order: P1, user-requested maintenance after PORT-003; independent of blocked disclosure/content tasks.
- Status: Verified complete, 2026-12-08, local implementation and automated verification scope.
- Dependencies/decision: preserve current Next.js conventions and existing edits; root README is the GitHub profile showcase; substantive project guides live in `docs/`. No hosted services, account changes, global agent reconfiguration, push, merge or deployment.
- Fixing commit/PR: none; changes remain in the working tree.
- Acceptance: local Graphify build/query works with explicit exclusions/freshness checks; discoverable project skill entrypoints validate; design critique becomes a standing UI requirement; documentation is consolidated with functioning links; formatting/documentation/CI rules exist and local application checks pass.

## Existing state and change

The current tree already contained the Next.js migration, a profile README replaced by development instructions, `convo.md` and `decisions.md` at the root, one active backlog, migration archives and a framework-generated root AGENTS.md. Inspected status, source/config/tests and recent commits (`41b27f1`, `8450b07`, `1feae3a`) before adding this item. Preserved the Next.js-generated agent blocks and unrelated edits.

Moved the conversation to `docs/source/convo.md`, decisions to `docs/architecture/decisions.md`, development instructions to `docs/development/setup.md`, and the retired-source note to `docs/archive/django-source.md`. Rebased affected links. Added a documentation index, architecture contracts, agent workflow, design-critic procedure, Graphify guide and short discoverable skill entrypoints. Conventional root/GitHub/skill discovery files remain in place; portfolio Markdown remains under `content/` because it is published application content.

Restored the root README from the original showcase: greeting, decorative imagery, SQL typing graphic, projects, skills, GitHub statistics and contact. Removed the retired Django template project entry, the visibly broken floating illustration, an opaque trailing string and the stale copyright year. No development or migration manual remains in that profile. Added accessible image alternatives without changing the intended presentation. Source comparison follows the owner's supplied GitHub screenshot; the new GitHub rendering and external image/service availability were not verified.

Installed official `graphifyy==0.9.128` and pinned its resolved tooling dependencies in `tools/requirements.txt`, isolated under ignored `.tools/graphify` using Python 3.14.3. Added a local-only shell-free wrapper for build/status/query/explain/path with source hashing and rejection of absent/stale maps. The graph is code-only; Markdown semantics and media are not sent to model services. Excluded retired sources, private environment/database paths, dependency noise and generated files. Output is ignored under `docs/generated/graphify/`.

Added Prettier, a repeatable `npm run check`, Markdown location/link/size validation, a PR review entrypoint, CI checks and Dependabot proposals for npm/Python tooling/GitHub Actions. Existing application source was formatted without intended behavior changes. Isolated tooling is excluded from lint, TypeScript and formatting. No auto-merge/deployment or extra runtime backend was introduced.

## Verification

- `npm run check`: PASS. Includes `format:check`, `docs:check`, `lint`, `npm test`, `build`, and `typecheck`. Nine tests pass: five publication tests and four maintenance checks covering broken/misplaced docs, valid fenced examples, archive size/out-of-project links, and source hashing with private/generated exclusions and ignore-rule invalidation. Production build prerenders the same routes.
- `npm run docs:check`: PASS for 22 Markdown files after adding this completion archive. Checks file targets and location/size; external URLs and heading anchors are outside its scope.
- `.tools/graphify/Scripts/python.exe -m pip check`: PASS, no broken requirements. Installation pins `graphifyy==0.9.128`; the wheel/dependencies installed successfully on Windows/Python 3.14.
- Skill Creator `quick_validate.py` run against `.agents/skills/graphify`, `design-critic`, and `portfolio-maintainer`: PASS for all three. Skills route to canonical project guides. They are available to normal project discovery on a subsequent turn; no global skill was replaced.
- `npm run graph:build`: PASS. Baseline graph after formatting had 179 nodes and 259 edges. Counts may grow when this final archive/config is rehashed; code sources are rechecked after the final rebuild.
- `node scripts/graphify.mjs query readCollection`: PASS, returned the content loader and route/test callers. `explain readCollection`: PASS. `path Home readCollection`: PASS, one-hop `Home() --calls--> readCollection()` relation. These commands use local graph traversal and do not prove complete semantic coverage.
- `npm run graph:status` after implementation changes: expected failure with `Project graph is stale`; rebuilt successfully before queries. Final graph is rebuilt after documentation closure so local state matches the delivered tree.
- Final helper change: `node node_modules/eslint/bin/eslint.js scripts/graphify.mjs tests/maintenance.test.mjs` PASS; `node --test tests/maintenance.test.mjs` PASS (4/4). `npm run docs:check` PASS (22 files) and `npm run format:check` PASS. Added `.gitignore`/`.graphifyignore` to source hashing and confirmed a scope change invalidates the state; ignored environment fixtures do not affect it.
- Final graph JSON assertions: PASS; live `app/page.tsx` and `lib/content.mjs` are present, with no source under archive, dependencies, local tools or private environment paths. `git check-ignore` confirms graph output and the tooling environment are ignored.
- `npm install` for the pinned formatter: PASS, 0 reported vulnerabilities. No production dependency was added for agent tooling.

## Design critic and limitations

Standing design critique now applies automatically to every UI change, with source findings and rendered evidence recorded separately. This change's source critique preserves the owner's profile showcase and separates developer material, removes a broken decorative image, and improves image alternatives. No portfolio interaction/layout behavior was changed. Rendered desktop/mobile review of the website remains PORT-003/PORT-010; no rendered GitHub review or screenshots were fabricated.

Graphify warns about a pre-existing older global Claude skill (0.9.16). That unrelated global installation was not changed or used for this project workflow. The local CLI and repository skill are the current pinned implementation. Graphify also reports that two files yielded no modeled symbols; it is an aid to source navigation, not proof of complete coverage. Linux/macOS tooling installation and hosted GitHub Actions/Dependabot execution were not exercised locally. External profile links/images and professional claims still require PORT-004/PORT-008 review.

Outcome: the requested local tooling, standing critic workflow, documentation layout and profile README separation are implemented and verified within this scope. No remaining implementation work for PORT-016. Next independent task: PORT-008 public project/source verification; blocked disclosure work remains PORT-001.

