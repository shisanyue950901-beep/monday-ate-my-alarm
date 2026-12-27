import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Fixed contest sentence: 111 characters, em dash U+2014 at index 95, straight apostrophe in "I'm".
const ENTRY: string =
  "Monday ate my alarm, my keys are in witness protection, and my patience just filed for divorce — I'm on my way.";

assert.ok(ENTRY.length > 0, `entry sentence must not be empty, got length ${ENTRY.length}`);
assert.ok(
  ENTRY.length <= 160,
  `entry sentence must be <= 160 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
);

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outFile: string = join(outDir, "entry.txt");
writeFileSync(outFile, `${ENTRY}\n`, "utf8");

console.log(ENTRY);
