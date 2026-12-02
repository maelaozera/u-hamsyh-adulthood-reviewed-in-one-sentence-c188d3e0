import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence product review of being an adult: a zero-star verdict
// on the freedom you thought you were buying, versus the calendar full
// of appointments you made yourself. The line is written exactly as-is,
// with no trailing newline.
const line =
  "Zero stars: I bought adulthood for the freedom and all I got was a calendar full of appointments I made myself.";

const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 160 || words > 25 || line.includes("\n")) {
  throw new Error("entry fails the gate: 1-160 chars, at most 25 words, one line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
