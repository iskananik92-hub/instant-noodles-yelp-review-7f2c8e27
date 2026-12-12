import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "★★☆☆☆ Third packet this week, boiled at 2:07 a.m. for an essay due at nine — he calls me dinner, but I'm really the only deadline he's met.";

// Self-check against the gate: 1-199 characters, single line, not only
// whitespace, no newline or control characters.
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank or only whitespace");
}
if ([...entry].length > 199) {
  throw new Error(`entry is ${[...entry].length} characters, over the 199 limit`);
}
if (/[\u0000-\u001f\u007f]/.test(entry)) {
  throw new Error("entry must be a single line without control characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
