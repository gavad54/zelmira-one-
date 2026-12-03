import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("the TypeScript ESLint minimatch override resolves to the patched release", async () => {
  const packageJson = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  const lock = JSON.parse(await readFile(new URL("../package-lock.json", import.meta.url), "utf8"));

  assert.equal(
    packageJson.overrides["@typescript-eslint/typescript-estree"].minimatch,
    "11.0.8",
  );

  const resolved = lock.packages[
    "node_modules/@typescript-eslint/typescript-estree/node_modules/minimatch"
  ];
  assert.ok(resolved, "the nested minimatch package must remain represented in the lockfile");
  assert.equal(resolved.version, "11.0.8");
  assert.equal(
    resolved.integrity,
    "sha512-nFQuYSTVrGvysVBps5Ih+0BdnYFN/Cj3C816r6+p7yK+FHrVLGE4O4N9AFwykrlNlvM2HYt+Rad1Uiro6h88Ig==",
  );
});
