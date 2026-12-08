# Graphify

Graphify is the official `graphifyy` Python package, isolated from the Next.js runtime. This project uses a small local skill and command wrapper so its procedures live in `docs/` and its defaults are explicit. We do not install upstream hooks, change global agent settings, start an MCP server, or use hosted graph storage.

Sources: [official repository](https://github.com/Graphify-Labs/graphify), [configuration](https://docs.graphify.com/reference/configuration), [package metadata](https://pypi.org/project/graphifyy/). The current upstream default branch is `v8`; `main` contains old releases. Do not install the unrelated single-y `graphify` package.

## Setup

Requires a working Python 3.14 interpreter for the checked-in tooling lock. From the repository root on Windows:

```powershell
python -m venv .tools/graphify
.tools/graphify/Scripts/python.exe -m pip install -r tools/requirements.txt
.tools/graphify/Scripts/python.exe -m pip check
```

On Linux/macOS with Python 3.14:

```sh
python3.14 -m venv .tools/graphify
.tools/graphify/bin/python -m pip install -r tools/requirements.txt
.tools/graphify/bin/python -m pip check
```

Do not reuse the retired application environment. `.tools/` is ignored. The package and its resolved dependencies are pinned in `tools/requirements.txt`. Upgrades must be reviewed and the graph rebuilt; the environment is development tooling only. Windows Python 3.14 is the verified platform; Linux/macOS setup is documented but must be verified on those platforms before claiming support.

## Commands

```sh
npm run graph:build
npm run graph:status
node scripts/graphify.mjs query "readCollection"
node scripts/graphify.mjs explain "readCollection"
node scripts/graphify.mjs path "Home" "readCollection"
```

The wrapper uses the isolated Python executable with `shell: false`, builds with `--code-only --no-cluster`, and fixes output under `docs/generated/graphify/`. This mode uses local parsing and does not run semantic document/image extraction or call an LLM API. Markdown guides are read directly through the [documentation index](../README.md). Code-only does not mean the documentation has been semantically indexed.

`.graphifyignore` excludes retired sources, private environment/database files, generated outputs, historical documents and dependency noise. Generated graph/report/cache files stay ignored, outside `public/`; do not publish them as portfolio assets. The wrapper only exposes local build/status/query/explain/path commands, not installers, hooks, servers or provider switches. No background watcher is needed for this small repository.

## Freshness and evidence

`graph:build` records a hash of the maintained source/config/docs after a successful extraction and rejects a build if those files changed during the run. `graph:status` and queries reject absent/stale graphs. After edits, rebuild before using the map for decisions. Changing ignored environment files does not change the source hash.

The hash is a local freshness signal, not a security signature, an ownership review, or proof that every language/file type is indexed. Check reported nodes/edges and inspect actual source for exact behavior. Generated graphs may omit framework conventions and inferred edges may be incomplete. Queries with no useful result are not proof that a feature is absent. Default to scoped queries; never paste the full graph into prompts.

When unavailable, state that Graphify is not installed or stale and inspect source directly. Do not silently report graph-backed findings. Store dated verification in [archives](../archive/) and unresolved work only in the [backlog](../BACKLOG.md).
