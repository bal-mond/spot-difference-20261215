// Twin Harbors — hand-in program for the make.fun spot-the-difference bounty.
// Node 22, standard library only. Copies this repository's game/ and
// screenshots/ into the output directory (/output in the grader, or
// MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there using the
// vendored buildDossier helper, exactly as the kit contract requires.
// The copy is a plain recursive file copy with no timestamps or random
// data, so running it twice produces byte-identical output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps mirror the gate: dossier text budget, screenshot count/size,
// and the game tree limits (file count, total bytes, path length).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(repoRoot, name);
  if (!existsSync(from)) throw new Error(`missing ${name}/ beside main.ts`);
  cpSync(from, join(outputDir, name), { recursive: true });
}

for (const required of ["game/index.html", "screenshots"]) {
  if (!existsSync(join(repoRoot, required))) {
    throw new Error(`Twin Harbors entry is incomplete: ${required} is missing`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyTree("game");
copyTree("screenshots");
const dossier = buildDossier(outputDir, caps);
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log(
  `Twin Harbors handed in: game/, screenshots/, dossier.json (${dossier.length} bytes)`,
);
