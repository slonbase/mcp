import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const lock = JSON.parse(readFileSync(new URL("../../package-lock.json", import.meta.url), "utf8"));

test("every locked package comes from npm, with its hash", () => {
  for (const [path, entry] of Object.entries(lock.packages)) {
    if (path === "") continue;
    assert.match(entry.resolved ?? "", /^https:\/\/registry\.npmjs\.org\//, path);
    assert.ok(entry.integrity, path);
  }
});
