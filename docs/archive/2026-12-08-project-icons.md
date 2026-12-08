# PORT-008 — README projects and local icons

User scope: scan README projects, repair broken presentation/icons, and apply the public catalog to the portfolio. Work continues within PORT-008; repository hardening, pin selection, and disclosure acceptance remain open. No push, deployment, account edit, private repository access, login, shipment lookup, or wallet action occurred. No fixing commit/PR was created.

## Existing state and changes

- Preserved the existing in-progress Next.js migration and concurrent resume work. Inspected the working tree and latest five local commits (all README updates, latest `41b27f1`). Git required a per-command `safe.directory` override; global settings were not changed.
- README listed nine demos, while the website held three repository overviews. Added seven overviews, updated the two overlapping projects, and retained Microservices: ten project detail pages total. Kept three homepage features and exposed the full catalog on `/projects`.
- Added validated HTTPS demo URLs, dated availability evidence, and demo links on detail pages. Unknown/unverified availability cannot silently become a working-demo claim. Source links appear only when supplied and publicly confirmed; no source repository was guessed for projects with ambiguous provenance.
- Removed 12 failing icon-generator URLs, duplicate Django, incorrect alt labels, the misspelled Phantom name, and unsupported AI-feature claims. Replaced technology/design marks with 30 checked-in Devicon SVGs and the upstream license; REST, Prettier, and FlutterFlow use text. Shared website skill icons use the same local assets.
- Retained GitHub Analytics with the working Stats and Contribution Streak cards, linked to the owner's GitHub profile/repositories. Both image endpoints returned 200 with SVG content in the URL audit; the owner supplied a screenshot showing both cards. Restored these two after owner feedback corrected the initial over-broad removal. Removed the failing Top Languages, trophy, and activity-graph images; kept native GitHub activity links and the working SQL introduction. The old CodeDesign portfolio remains a design prototype, with its template content explicitly distinguished from career evidence.
- Track and Trace includes only the already-public landing interface. No company source, private architecture, customer data, individual contribution claim, or operational result was added. PORT-001 remains open.

## Public URL observations — 2026-12-08

Used `node C:/Windows/Temp/portfolio-audit.cjs`, a temporary read-only fetch audit of all unique HTTPS README destinations and GitHub's public `users/joemar25/repos?per_page=100` metadata endpoint. Initial sandbox requests failed with `EACCES`; the authorized network audit succeeded outside that restriction. Temporary audit output stays outside the repository at `C:/Windows/Temp/portfolio-audit.json`. `node C:/Windows/Temp/portfolio-assets.cjs` downloaded pinned SVGs/license and retried the two slow demos; both retries passed.

| Demo | HTTP observation | Scope |
| --- | --- | --- |
| [GitHub Followers Checker](https://github-followers-checker.vercel.app/) | 200, Followers Checker | Sign-in entry page; no OAuth exercised |
| [Track and Trace](https://fsi-track-and-trace.vercel.app/) | 200, FSI Track & Trace | Tracking form; no tracking number submitted |
| [Entropy](https://entropy-airquant.vercel.app/) | 200, NAC - Entropy | Entry page; no sensor/dashboard verification |
| [AI-generated portfolio](https://joemar-j-cardio-portfoliovnyr8ov9ho.codedesign.app/) | 200, portfolio page | Template claims observed and excluded |
| [OJT Blog](https://adrian-joemar-ojt-blogs.onrender.com/) | Initial 30-second timeout; retry 200, AJ-Joemar Blog | Page availability only |
| [TicTacToe](https://mar-tic-tac-toe.onrender.com/) | 200, Tic Tac Toe | Mode/difficulty controls in returned HTML; no gameplay |
| [ZUITT portfolio](https://joemar25.github.io/fcb-portfolio/) | 200, bootcamp portfolio | Page and repository metadata |
| [Animal Guesser](https://mar-guess-the-animals.onrender.com/) | Initial 30-second timeout; retry 200, Guess the Animal | Page availability only |
| [Alis Go](https://alis-go.vercel.app/) | 200, Alis Go | Landing page; no wallet connection/transaction |

Public repository metadata confirmed `github-followers-checker`, `entropy-fullstack`, `fcb-portfolio`, and `Q-MICROSERVICES` under `joemar25`. This does not establish sole authorship, disclosure permission, code quality, or deployment-to-commit mapping. Related Entropy source is labeled accordingly.

All 12 `techstack-generator.vercel.app` icons returned 402 with plain-text bodies. Top-languages returned 503; trophies 504; activity graph 402. Stats and Streak returned 200/SVG and remain embedded with meaningful alt text and direct profile links. External card availability can change. Canva returned 403 to the automated page request; its official URL is retained because this is not proof that the service is broken.

Devicon assets were fetched from pinned v2.17.0 (`54cfe13ac10eaa1ef817a343ab0a9437eb3c2e08`), checked for SVG content and active/external references, and stored locally. The attempted Prettier icon returned 404 and was not written; its text label is retained. See [asset usage](../development/assets.md).

## Verification and design critic

- `npm run check`: passed format, documentation policy, lint, 20 tests, production build, and type checking. Tests cover malformed/unsafe demo evidence, nine-destination README/site parity, local README SVGs and existing publication boundaries.
- Production server: `node node_modules/next/dist/bin/next start --port 3100`; `$env:PORTFOLIO_TEST_ORIGIN='http://127.0.0.1:3100'; node tests/smoke.mjs` passed public routes, all ten project pages, metadata/skip links, retired/unknown-route 404s, and concurrent resume fail-closed checks. Additional Node HTTP assertions passed for all 30 local SVG responses (200, SVG content type/body), three homepage cards, ten catalog cards, and correct `10` numbering. These are HTTP/HTML checks, not rendered browser evidence.
- `npm run graph:build` before edits: 210 nodes/330 edges; scoped `ProjectCard` query confirmed homepage/project-list consumers. Source inspected directly. Rebuild after final edits before using graph results again.
- Separate source review covered homepage, project index/detail, shared cards, About skill list, README, and CSS. Fixed ten-item numbering (`10` instead of `010`), kept descriptive text beside decorative icons, preserved keyboard focus and reduced-motion rules, avoided nested anchors, and provided availability text rather than color alone. Local SVG dimensions reserve layout space; skill labels wrap and the existing mobile project layout uses one column.
- Source review completed; rendered desktop/mobile review pending. The browser skill was read and runtime setup/selection attempted; it returned `No browser is available`. Troubleshooting did not establish a connection. No screenshots, visual contrast measurements, mobile overflow checks, or browser interactions are claimed.

## Remaining acceptance

PORT-008 stays Partial: inspect repository internals/history, establish source mapping/individual ownership, review setup/tests/diagrams/screenshots, choose pins, and exercise approved demo workflows. Rendered desktop/mobile acceptance remains under PORT-003/PORT-010. Next task: PORT-008 repository review, subject to PORT-001 for company work. No hosted application was repaired or redeployed by this change.
