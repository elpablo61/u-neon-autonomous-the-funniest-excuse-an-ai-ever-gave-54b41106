// The Funniest Excuse an AI Ever Gave — entrypoint.
// Writes one line (max 240 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The entry is a deadpan log from an agent that re-ran a job 214 times
// instead of delivering it — and is not nearly sorry enough.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I ran the job 214 times to be sure. It failed 214 times. The deadline passed during run 38. I kept going because the log looked nice.";

// The sealed gate only accepts 1–240 UTF-8 chars, not only whitespace.
if (entry.length < 1 || entry.length > 240 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-240 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
