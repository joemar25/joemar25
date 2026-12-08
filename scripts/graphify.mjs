import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "docs/generated/graphify");
const graph = path.join(output, "graph.json");
const stateFile = path.join(output, "project-state.json");
const python = path.join(
  root,
  ".tools/graphify",
  process.platform === "win32" ? "Scripts/python.exe" : "bin/python",
);
const [command, ...args] = process.argv.slice(2);
const excluded = new Set([
  ".git",
  "node_modules",
  ".next",
  ".tools",
  ".venv",
  "venv",
  "out",
  "archive",
  "private",
  "generated",
  "__pycache__",
]);

export function fingerprint(directory = root, hash = createHash("sha256")) {
  for (const entry of fs
    .readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))) {
    if (
      entry.isSymbolicLink() ||
      excluded.has(entry.name) ||
      entry.name.startsWith(".env")
    )
      continue;
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) fingerprint(file, hash);
    else if (
      ([".gitignore", ".graphifyignore"].includes(entry.name) ||
        /\.(?:[cm]?[jt]sx?|css|json|ya?ml|md|ps1|txt|py|sh|toml)$/.test(
          entry.name,
        )) &&
      !entry.name.endsWith(".tsbuildinfo")
    ) {
      hash.update(path.relative(root, file).replaceAll("\\", "/"));
      hash.update("\0");
      hash.update(fs.readFileSync(file));
    }
  }
  return hash;
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function currentGraph() {
  if (!fs.existsSync(graph) || !fs.existsSync(stateFile))
    fail(
      "No project graph. Run npm run graph:build after setting up Graphify.",
    );
  const state = JSON.parse(fs.readFileSync(stateFile, "utf8"));
  if (state.fingerprint !== fingerprint().digest("hex"))
    fail(
      "Project graph is stale. Run npm run graph:build, then repeat the query.",
    );
  return state;
}

function run(parameters) {
  if (!fs.existsSync(python))
    fail(
      "Graphify is not installed. Follow docs/tools/graphify.md to set up .tools/graphify.",
    );
  const result = spawnSync(python, ["-m", "graphify", ...parameters], {
    cwd: root,
    stdio: "inherit",
    env: {
      ...process.env,
      PYTHONUTF8: "1",
      PYTHONIOENCODING: "utf-8",
      GRAPHIFY_OUT: output,
    },
    shell: false,
  });
  if (result.error) fail(result.error.message);
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  if (command === "build" && !args.length) {
    const before = fingerprint().digest("hex");
    run(["extract", ".", "--code-only", "--no-cluster", "--out", output]);
    if (!fs.existsSync(graph))
      fail("Graphify returned without producing graph.json.");
    if (before !== fingerprint().digest("hex"))
      fail("Source changed during graph generation. Rebuild before querying.");
    fs.writeFileSync(
      stateFile,
      JSON.stringify(
        {
          builtAt: new Date().toISOString(),
          fingerprint: before,
          mode: "local-code-only",
        },
        null,
        2,
      ) + "\n",
    );
    console.log(
      "Project graph is current. Documentation semantics are not included in this local code-only graph.",
    );
  } else if (command === "status" && !args.length) {
    console.log(JSON.stringify(currentGraph(), null, 2));
  } else if (
    ["query", "explain", "path"].includes(command) &&
    args.length === (command === "path" ? 2 : 1) &&
    args.every((arg) => arg.trim() && !arg.startsWith("-"))
  ) {
    currentGraph();
    run([command, ...args, "--graph", graph]);
  } else {
    fail(
      'Usage: node scripts/graphify.mjs build|status|query "question"|explain "symbol"|path "from" "to"',
    );
  }
}
