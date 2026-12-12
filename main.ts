// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
// Second rewrite: a one-star review from packet 19 of an emergency 24-pack.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "★☆☆☆☆ I was one of 24 bought 'for emergencies' in March; I'm packet 19, eaten standing over the sink at 2:14 a.m. — the emergency is just how he lives now.";

const codePoints = [...entry].length;
if (codePoints < 1 || codePoints > 199) {
  throw new Error(`entry must be 1-199 characters, got ${codePoints}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim() || entry.trim().length === 0) {
  throw new Error("entry must not have leading/trailing whitespace");
}
for (const ch of entry) {
  const cp = ch.codePointAt(0) ?? 0;
  if (cp < 0x20 || (cp >= 0x7f && cp <= 0x9f)) {
    throw new Error(`entry contains a control character (U+${cp.toString(16)})`);
  }
}
if (!/^[★☆]{5} /.test(entry)) {
  throw new Error("entry must open with a five-star Yelp-style rating");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${codePoints} characters)`);
