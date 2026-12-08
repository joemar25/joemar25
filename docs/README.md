# Documentation

This folder is the home for maintained project documentation. The root `README.md` is the public GitHub profile showcase; it is not a development manual.

| Need                                          | Read                                           |
| --------------------------------------------- | ---------------------------------------------- |
| Current work and blockers                     | [Authoritative backlog](BACKLOG.md)            |
| Case studies, media, metrics and shared tools | [Content authoring](content/authoring.md)      |
| Folder architecture and dependency boundaries | [Architecture](architecture/overview.md)       |
| Supported decisions and contracts             | [Current decisions](architecture/decisions.md) |
| Install, run and validate the portfolio       | [Development setup](development/setup.md)      |
| Technology icon sources and usage             | [Local assets](development/assets.md)          |
| Private resume and email delivery             | [Resume configuration](development/resume.md)  |
| Agent roles and delivery rules                | [Agent workflow](agents/workflow.md)           |
| Required critique for UI changes              | [Design critic](agents/design-critic.md)       |
| Local code graph and setup                    | [Graphify](tools/graphify.md)                  |
| Conversation that motivated the portfolio     | [Source conversation](source/convo.md)         |
| Previous verification and superseded material | [Archives](archive/)                           |

`docs/source/` is supplied context, not verified career evidence. `docs/archive/` is historical and does not replace current rules. `docs/generated/graphify/` is ignored, reproducible local tooling output; it is not a source of instructions or public assets.

Only discovery files remain outside this folder: the GitHub profile `README.md`, root `AGENTS.md`, agent `SKILL.md` entrypoints, and GitHub's pull-request template. They preserve their required locations and link to the maintained guides. `content/` contains published portfolio material, not project documentation. `archive/django/` contains retired source code, not an alternate runtime.

Keep one active backlog. Move completed evidence into linked topic/date archives, preserve IDs and decisions, and split maintained Markdown near 600 lines. Keep current contracts and unresolved acceptance visible regardless of length.
