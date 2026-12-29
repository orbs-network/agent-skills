// Read-only candidate lookup. Never source an env file or run project code.
import { lstatSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { parseArgs, parseEnv } from "node:util";
import { pathToFileURL } from "node:url";

function stat(path) {
  return lstatSync(path, { throwIfNoEntry: false });
}

function settings(folder, mode) {
  const env = Object.create(null);
  for (const suffix of ["", ".local", "." + mode, "." + mode + ".local"]) {
    const file = join(folder, ".env" + suffix);
    const info = stat(file);
    if (!info) continue;
    if (!info.isFile() || info.size > 1024 * 1024) throw new Error("Unsupported env file");
    Object.assign(env, parseEnv(readFileSync(file, "utf8")));
  }
  const shared = env.VITE_DEX_ID ?? env.NEXT_DEX_ID;
  return {
    spot: (env.VITE_SPOT_DEX_ID ?? shared ?? env.NEXT_PLATFORM ?? "").trim(),
    perps: (env.VITE_PERPS_DEX_ID ?? shared ?? env.NEXT_PUBLIC_DEX_ID ?? "").trim().toUpperCase(),
  };
}

export function findApps({ spot, perps, cwd = process.cwd(), root = join(homedir(), "Documents", "Whitelabel") }) {
  const requested = { spot: spot?.trim(), perps: perps?.trim().toUpperCase() };
  const products = Object.keys(requested).filter(key => requested[key]);
  if (!products.length) throw new Error("Supply a confirmed --spot or --perps ID");
  const folders = new Set([realpathSync(cwd)]);
  const candidates = [];
  const unchecked = [];
  if (stat(root)?.isDirectory()) {
    for (const entry of readdirSync(root, { withFileTypes: true })) {
      if (entry.isDirectory() && !entry.name.startsWith(".")) folders.add(realpathSync(join(root, entry.name)));
    }
  } else if (stat(root)) unchecked.push(root);
  for (const folder of folders) {
    try {
      if (!stat(join(folder, "lib/products.ts"))?.isFile()) continue;
      const modes = ["development", "production"].map(mode => settings(folder, mode));
      const matches = products.filter(key => modes.some(env => env[key] === requested[key]));
      if (!matches.length) continue;
      const conflicts = products.filter(key => modes.some(env => env[key] && env[key] !== requested[key]));
      const modeDifferences = ["spot", "perps"].filter(key => modes[0][key] !== modes[1][key]);
      const records = ["DEPLOYMENT.md", ".vercel/project.json", ".netlify/state.json"]
        .filter(file => stat(join(folder, file))?.isFile());
      candidates.push({ folder, matches, conflicts, modeDifferences, records });
    } catch {
      unchecked.push(folder);
    }
  }
  return { candidates, unchecked };
}

if (process.argv[1] && pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url) {
  const { values } = parseArgs({ options: { spot: { type: "string" }, perps: { type: "string" } } });
  console.log(JSON.stringify(findApps(values), null, 2));
}
