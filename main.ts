import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Cat voice: sleep first, food bowl second, urgency gets batted off the desk.
const line =
  "AUTO-REPLY: My human is on vacation. I'm sleeping in the sunbeam, urgent matters get knocked off the desk, and my half-empty bowl is a famine.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
