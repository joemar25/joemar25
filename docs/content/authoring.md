# Portfolio content authoring

This is a content contract and evidence map, not a second task queue. Status, order, blockers, and acceptance remain in the [backlog](../BACKLOG.md). The December 9 master checklist supplies desired coverage, not repository verification or disclosure permission. International availability and relocation are requested again; confirm accurate owner wording before publication.

## Public presentation and tools

Use **Full-Stack Software Engineer | Enterprise Systems, Desktop & Mobile Applications, Cloud & AI-Assisted Engineering** consistently. Include data synchronization in the introduction. Explain engineering decisions through actual projects. The homepage retains three selected source-backed public projects; About provides engineering context, responsible AI practices used in this repository, and the complete toolbox. Preserve the existing routes and design system.

The owner explicitly keeps private repository projects unpublished. Do not treat them as awaiting approval, promote them into cards, or show private names/source links. Source review does not change this selection boundary. Work and About explain that the portfolio shows selected public projects and some professional work remains confidential; generic capability coverage can remain visible. The 17-project map below is internal authoring context, not a requirement to display every repository.

`lib/toolbox.mjs` is the authoritative technology catalog. The homepage/illustration use nine featured skills; About uses all groups. `npm run profile:sync` updates the marked README section; `npm run profile:check` detects drift locally and in CI. Tool presence is not a proficiency rating. A project's `stack` must reflect inspected source or confirmed implementation.

Classify personal, professional, academic, research, open-source, and proof-of-concept projects accurately. Public visibility and a non-fork flag do not prove sole authorship. Attribute team work; omit individual responsibilities until established. Professional case studies require `classification: Professional` and `disclosureApproved: true` after actual disclosure review. This editorial flag records review; it cannot grant employer permission. The existing Track and Trace overview remains limited to the already-public interface, without contribution or internal implementation claims.

## Case-study structures

These neutral authoring files are `published: false`. Unpublished files are still readable in a public repository. Never place confidential evidence, credentials, customer records, financial records, production endpoints or infrastructure identifiers in them. Keep sensitive material outside the repository.

| Requested study                                  | Authoring structure                                            | Acceptance owner                        |
| ------------------------------------------------ | -------------------------------------------------------------- | --------------------------------------- |
| Enterprise Logistics Management Platform         | [Draft](../../content/projects/enterprise-logistics.md)        | PORT-005; PORT-001 disclosure           |
| Offline-First Courier Mobile Application         | [Draft](../../content/projects/offline-courier.md)             | PORT-006; PORT-001                      |
| Hybrid Cloud and Database Synchronization        | [Draft](../../content/projects/hybrid-cloud-sync.md)           | PORT-007; PORT-001                      |
| ITMS DMS (Syncker) — database synchronization    | [Separate draft](../../content/projects/itms-dms.md)           | PORT-011; PORT-001                      |
| ITMS Desktop App — C# batch operations           | [Separate draft](../../content/projects/desktop-batch-sync.md) | PORT-011; PORT-001                      |
| ITMS Hub Assign                                  | [Draft](../../content/projects/itms-hub-assign.md)             | PORT-011; PORT-001                      |
| AI-Powered Proof of Delivery Annotation          | [Draft](../../content/projects/pod-annotation.md)              | PORT-011; PORT-001                      |
| Financial Transaction and Payment Management     | [Draft](../../content/projects/financial-workflows.md)         | PORT-011; PORT-001                      |
| Shipment Tracking and External API Integration   | [Draft](../../content/projects/shipment-api-integration.md)    | PORT-011; PORT-001                      |
| Database Performance and Production Optimization | [Draft](../../content/projects/database-optimization.md)       | PORT-011; PORT-001                      |
| AWS Migration and Disaster Recovery              | [Draft](../../content/projects/aws-migration-recovery.md)      | PORT-011; PORT-001                      |
| Hotel and Resort Booking Platform                | [Draft](../../content/projects/hotel-resort-booking.md)        | PORT-011; PORT-001                      |
| Offline-First Geotagging Application             | [Draft](../../content/projects/offline-geotagging.md)          | PORT-011; PORT-001                      |
| Operational Dashboards and Data Management       | [Draft](../../content/projects/operational-dashboards.md)      | PORT-011; PORT-001                      |
| English-to-ASL Neural Machine Translation        | [Draft](../../content/projects/english-asl-research.md)        | PORT-012; attribution/source/permission |
| University Syllabus Management System            | [Draft](../../content/projects/syllabus-management.md)         | PORT-012; attribution/source/permission |

Each structure prompts for overview/context, business problem, individual role, implemented solution/features, actual stack/architecture, challenges, decisions/trade-offs, AI assistance/human review, security, performance/reliability, tests, deployment, verified impact, lessons, media, and availability. Omit irrelevant, unverified, or confidential sections. Never present proposals as shipped software. Use Markdown; raw HTML/MDX is disabled.

Frontmatter `role`, `stack`, and `capabilities` provide compact facts. `featured: true` selects homepage work; maintain three current source-backed features. `brief` holds one short sentence each for `purpose`, `approach` and `outcome`. Optional media/results sections render only when populated and approved/verified. Rebuild after changes.

## Master checklist coverage

All 17 requested projects map below. Public overviews are not complete case studies; preserve existing review evidence instead of resetting it to an unsupported `0/17` counter. The scopes below are owner descriptions to verify, except where published overviews already cite inspected source.

| Requested project                                 | Existing content and scope to verify                                                                                                      | Task         |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| GDTMS v2 — Enterprise Logistics Management System | `enterprise-logistics`: Laravel, React, Inertia.js; logistics and automation                                                              | PORT-005     |
| ITMS Hub Assign                                   | `itms-hub-assign`: assignment management and operational workflows                                                                        | PORT-011     |
| FSI Track and Trace                               | `track-and-trace` public interface; `shipment-api-integration` draft; internal integration and contribution unverified                    | PORT-008/011 |
| Hotel and Resort Booking System                   | `hotel-resort-booking`: reservations, availability, payments and production maintenance                                                   | PORT-011     |
| Quanby Operational Dashboards                     | `operational-dashboards`: visualization, REST APIs and database engineering                                                               | PORT-011     |
| ITMS DMS (Syncker)                                | `itms-dms`: selected source verifies Rust/Tauri, two-way reconciliation, conflict detection and deferred retries; disclosure/runtime open | PORT-011     |
| ITMS Desktop App                                  | `desktop-batch-sync`: selected source verifies C#/.NET/WPF, persistent image queues and integrity checks; disclosure/runtime open         | PORT-011     |
| GDTMS v2 Mobile App                               | `offline-courier`: selected Flutter/Dart and sync source reviewed; GDTMS title differs from package branding and needs confirmation       | PORT-006     |
| Quanby Geotagging Application                     | `offline-geotagging`: offline collection, geolocation and synchronization                                                                 | PORT-011     |
| AWS and On-Premise Infrastructure                 | `hybrid-cloud-sync`: hybrid deployment and continuity; Syncker owns application synchronization details                                   | PORT-007     |
| AWS Cross-Account Migration                       | `aws-migration-recovery`: RDS snapshots, S3 backups and decommissioning                                                                   | PORT-011     |
| English-to-ASL Translation System                 | `english-asl-research`: transformers, neural translation and 3D avatar animation                                                          | PORT-012     |
| AI-Powered Proof of Delivery Annotation           | `pod-annotation`: document/image extraction proof of concept                                                                              | PORT-011     |
| University Syllabus Management System             | `syllabus-management`: academic processes and reporting                                                                                   | PORT-012     |
| Q-MICROSERVICES                                   | [Source-reviewed overview](../../content/projects/microservices.md): NestJS scaffold; runtime/transport incomplete                        | PORT-008     |
| GitHub Followers Checker                          | [Source-reviewed overview](../../content/projects/github-followers-checker.md); broader runtime/attribution acceptance remains open       | PORT-008     |
| Entropy AirQuant                                  | [Source-reviewed overview](../../content/projects/entropy-airquant.md); broader runtime/attribution acceptance remains open               | PORT-008/012 |

All professional entries also depend on PORT-001. Syncker and the C# desktop app need separate architecture, features, tests, media, and impact evidence. Never infer conflict resolution, retries, loop prevention, or recovery from “bidirectional synchronization.” Keep private repository review notes and sensitive evidence outside this repository.

Apply editorial priority only to projects the owner selects for public presentation. The earlier request to promote Syncker and the C# desktop app is superseded by the explicit private-repository exclusion; neither belongs in the current publication order. Keep identity/capabilities (PORT-004), selected public evidence (PORT-008), approved career material (PORT-009), and UI acceptance (PORT-010) active. Other professional/research material remains subject to source, contribution, selection, and disclosure checks. No redesign or navigation change is required.

Capability evidence should cover full-stack/frontend/backend/APIs; Rust/Tauri/C# desktop; Flutter/offline-first mobile; SQL/indexing/migration/synchronization; distributed consistency; AWS/hybrid deployment; authentication/authorization/data protection; caching/queues/query performance; modular architecture/reusable services; tests/regressions; AI/agent workflows; monitoring/recovery; and business automation. These are evidence targets, not blanket proficiency claims. Tie public claims to reviewed work and individual contributions.

For AI-assisted engineering, cover requirements, context engineering, architecture, implementation/prototyping, refactoring, security analysis, test/edge-case generation, review/regression prevention, optimization, troubleshooting, and documentation only where actual use is established. State human oversight and verification. Faster delivery is the intended benefit; measured acceleration needs evidence.

## Media contract

Create original/synthetic or approved anonymized assets in `public/projects/<slug>/`. Do not use stock images as evidence. Local paths must resolve to real files inside public assets. Traversal, remote image URLs, missing assets, and active SVG content fail validation. Reviewed static SVG diagrams are allowed; use raster screenshots. Review SVGs before approval.

| Field/type          | Supported content                                                                                        |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| `cover`             | Approved image/GIF/diagram object; animated covers require a static `thumbnail`                          |
| `media: image`      | Screenshot, optional thumbnail, full-size original link                                                  |
| `media: gif`        | Animation behind a user-controlled disclosure                                                            |
| `media: diagram`    | Architecture/workflow illustration and full-size link                                                    |
| `media: comparison` | Before/after images using `src`, `after`, and `afterAlt`                                                 |
| `media: video`      | MP4/WebM, controls, muted, no autoplay, optional poster; captions or text transcript required            |
| `media: embed`      | Exact YouTube privacy-enhanced `/embed/<id>` or Vimeo `/video/<id>` URL; iframe loads only after a click |

Every approved item needs `type`, `title`, `description`, and `src`. Images also need `alt`, `width`, and `height`; optional `caption` adds context. `approved: false`/absent items are excluded before paths are read. Approved missing/invalid assets fail the build, preventing broken media in a new release. Maximum 20 gallery items. Thumbnails should retain the original aspect ratio. Videos may provide local `.vtt` captions or a `transcript` string.

`npm run build:check` inspects the production server trace manifests for accidentally included private workspace paths. Media validation is restricted to public project assets and excluded from broad bundler tracing; public assets ship separately. This packaging check supplements disclosure review and does not certify the contents of an approved asset.

Example structure only; these paths are deliberately not public assets:

```yaml
published: false
media:
  - type: image
    approved: false
    title: Synthetic workflow
    description: Explain the functionality and technical context.
    src: /projects/example/workflow.png
    alt: Describe the workflow without customer information.
    width: 1280
    height: 720
    caption: State whether this is synthetic or approved/anonymized.
  - type: video
    approved: false
    title: Workflow walkthrough
    description: Explain what the recording demonstrates.
    src: /projects/example/walkthrough.webm
    poster: /projects/example/poster.webp
    captions: /projects/example/captions.vtt
```

The portfolio's own project includes a source-based architecture diagram. It is labeled as an illustration, not a production screenshot/topology. Public demos use real screenshots with a capture date in the caption; recapture them and update `checked` when a demo changes. To use one image as both cover and first gallery item, anchor it (`cover: &cover`, then `- *cover` under `media`).

## Measurements and credibility

Optional `metrics` entries require `label`, numerical `value` text, `context`, public HTTPS `source`, and `verified: true`. Unverified entries and placeholders fail publication. Set the flag only after measurement and disclosure review. No metrics are published by this implementation.

Collect baseline/result, environment, workload/data size, method, date, scope, and caveats before comparing query/API latency, query count, manual work, batch volume, failed/recovered jobs, adoption, infrastructure cost, software quality, or development time. Keep confidential logs private and cite approved public evidence. A retry function does not establish reliability, a test file does not establish passing tests, and an installed dependency does not establish an implemented feature.

## Responsible AI and articles

About describes planning, focused changes, review, tests, confidentiality boundaries, and human release accountability visible in this repository. It does not assert company-wide AI use, multi-model validation, productivity multipliers, or security certification. Name tools only when actual use is established. Preserve current supported business rules; the plan does not authorize legacy compatibility behavior or scope expansion.

PORT-013 owns article publication/evidence/priorities. Engineering is a personal journal about how Joemar thinks, makes decisions and approaches user experience. Its three current reflections cover complete experiences, responsible portfolio disclosure and small usability details. The landing page links to each entry and supports topic filters. Keep public entries free of code snippets, source-file paths, environment/configuration details, employer incidents, invented metrics and unverified impact claims. An empty collection still renders an honest empty state. This owner clarification supersedes the initial technical-tutorial direction.

Requested additional topics remain: offline-first design; AI-assisted production development; validating AI-generated code; regression prevention; Laravel N+1 optimization; financial approvals; hybrid consistency; AWS cross-account migration; background Excel imports; reusable business services; secure external APIs; enterprise modernization; requirements-to-deployment; duplicate financial transaction prevention. Existing incident/recovery and AI document-extraction topics remain covered by PORT-013. Use actual approved experience before authoring professional stories.

## Remaining owner evidence

Professional publication still needs approved descriptions, individual contribution, actual stack/architecture, security/recovery behavior, testing/deployment evidence, and permitted visuals. Employment/education dates, graduation, certifications versus exam preparation, the approved résumé PDF, and live delivery configuration remain PORT-009. Do not infer credentials from repository names or reuse template testimonials/employers. Confirm international availability and relocation wording with the owner; do not infer visa or work-authorization status. GitHub and LinkedIn links already exist; account edits require separate authorization.
