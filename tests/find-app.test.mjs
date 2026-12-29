import assert from "node:assert/strict";
import { mkdirSync, realpathSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { findApps } from "../skills/whitelabel-add-product/scripts/find-app.mjs";

function fixture(t) {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "whitelabel-lookup-")));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  function app(name, env) {
    const dir = join(root, name);
    mkdirSync(join(dir, "lib"), { recursive: true });
    writeFileSync(join(dir, "lib/products.ts"), "");
    writeFileSync(join(dir, ".env.local"), env);
    return dir;
  }
  const cwd = app("template", "VITE_PERPS_DEX_ID=ORBS");
  return { root, app, find: ids => findApps({ cwd, root, ...ids }) };
}

test("find a renamed project by product, never by the other ID or a partial match", t => {
  const { app, root, find } = fixture(t);
  const folder = app("old-name", "VITE_SPOT_DEX_ID=Example1\nVITE_PERPS_DEX_ID=CODE\nPRIVATE=secret");
  symlinkSync(folder, join(root, "alias"));
  const { candidates } = find({ spot: "Example1", perps: "code" });
  assert.deepEqual(candidates, [{ folder, matches: ["spot", "perps"], conflicts: [], modeDifferences: [], records: [] }]);
  for (const spot of ["CODE", "example1", "Example"]) assert.deepEqual(find({ spot }).candidates, []);
  assert.throws(() => find({}), /confirmed/);
});

test("report duplicates, conflicting IDs and production overrides without selecting a winner", t => {
  const { app, find } = fixture(t);
  const folder = app("one", "VITE_DEX_ID=OLD\nVITE_SPOT_DEX_ID=\nVITE_PERPS_DEX_ID=ABC");
  writeFileSync(join(folder, ".env.production.local"), "VITE_SPOT_DEX_ID=Different");
  app("two", "NEXT_PUBLIC_DEX_ID=ABC");
  assert.deepEqual(find({ spot: "OLD" }).candidates, []);
  const { candidates } = find({ perps: "ABC", spot: "Expected" });
  assert.equal(candidates.length, 2);
  const first = candidates.find(item => item.folder === folder);
  assert.deepEqual(first.conflicts, ["spot"]);
  assert.deepEqual(first.modeDifferences, ["spot"]);
});
