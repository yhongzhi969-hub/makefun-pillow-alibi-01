import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pillow's alibi, spoken in its own defense (128 chars, gate is 160):
// three alarms were snoozed by the human hand, never by the feathers.
const line =
  "In my defense, he set three alarms, snoozed all three, and blamed me — I am literally stuffed with feathers, not authority.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
