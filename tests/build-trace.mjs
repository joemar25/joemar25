// Run after next build. Guard against accidentally packaging workspace secrets
// or retired/private sources through an overly broad filesystem trace.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const traces = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith(".nft.json")) traces.push(file);
  }
}
walk(path.join(root, ".next", "server"));
assert.ok(
  traces.length > 0,
  "No server trace manifests; run npm run build first",
);
let references = 0;
for (const trace of traces) {
  const { files } = JSON.parse(fs.readFileSync(trace, "utf8"));
  assert.ok(Array.isArray(files), `Invalid trace: ${trace}`);
  for (const file of files) {
    const relative = path
      .relative(root, path.resolve(path.dirname(trace), file))
      .replaceAll("\\", "/");
    assert.ok(
      !/^(?:\.env(?:\.|$)|\.(?:git|tools)(?:\/|$)|(?:private|archive)(?:\/|$))/.test(
        relative,
      ),
      `Private workspace path in server trace: ${relative}`,
    );
    references++;
  }
}
console.log(
  `PASS ${traces.length} server trace manifests (${references} file references): no private workspace paths`,
);
