// The Robot Vacuum's Funniest Excuse — make.fun entry.
// Writes one line (max 120 chars): the excuse a robot vacuum gives
// for missing a spot. Stdlib-only, deterministic, Node 22.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I circled that crumb 214 times since March, named it Gerald — honestly, he's the only one here who never unplugs me.";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(repoDir, "..", "output");
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
