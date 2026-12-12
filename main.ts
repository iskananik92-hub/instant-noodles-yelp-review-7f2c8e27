import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "★★☆☆☆ Would not be boiled again: at 2:06 a.m. he skipped bed, a shower, and the salad he bought Monday, then thanked me for 'keeping him alive' — sir, I am 380 calories of evidence.";

// Self-check against the gate: UTF-8, 1-199 characters, single line,
// not only whitespace. Count code points so the star glyphs count once each.
const charCount = [...entry].length;
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (charCount < 1 || charCount > 199) {
  throw new Error(`entry must be 1-199 characters, got ${charCount}`);
}
if (/[\u0000-\u001F\u007F]/.test(entry)) {
  throw new Error("entry must be a single line without control characters");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
