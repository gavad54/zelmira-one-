import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const lock = JSON.parse(readFileSync(new URL("../package-lock.json", import.meta.url), "utf8"));

const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

function compareVersions(left, right) {
  const a = left.split(".").map(Number);
  const b = right.split(".").map(Number);
  for (let index = 0; index < 3; index += 1) {
    if ((a[index] ?? 0) > (b[index] ?? 0)) return 1;
    if ((a[index] ?? 0) < (b[index] ?? 0)) return -1;
  }
  return 0;
}

test("all locked cross-spawn versions are outside GHSA-ghv9-86vm-4v8m ranges", () => {
  const entries = Object.entries(lock.packages ?? {}).filter(([path]) =>
    path === "node_modules/cross-spawn" || path.endsWith("/node_modules/cross-spawn")
  );

  assert.ok(entries.length > 0, "cross-spawn must be represented in the lockfile");

  for (const [path, entry] of entries) {
    const version = entry.version;
    const safe =
      (version.startsWith("7.") && compareVersions(version, "7.1.0") >= 0) ||
      (version.startsWith("6.") && compareVersions(version, "6.0.7") >= 0) ||
      compareVersions(version, "8.0.0") >= 0;

    assert.ok(safe, `Affected cross-spawn version remains at ${path}: ${version}`);
  }
});

test("package manifest pins the fixed cross-spawn release", () => {
  assert.equal(manifest.overrides?.["cross-spawn"], "7.1.0");
});
