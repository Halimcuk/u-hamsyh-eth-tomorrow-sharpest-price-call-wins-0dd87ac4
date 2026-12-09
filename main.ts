// ETH Tomorrow: Sharpest Price Call Wins — one line, one direction,
// one catalyst (FOMC), one exact invalidation level. No hedging.
// Deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH falls to $1,380 on Dec 10 as the FOMC holds rates and Powell rules out a January cut; invalidated by a daily close above $1,467.";

const DASHES = ["-", "\u2013", "\u2014"];

if (ENTRY.length === 0) {
  throw new Error("entry must not be empty");
}
if (ENTRY.length > 240) {
  throw new Error(`entry is ${ENTRY.length} characters, over the 240 limit`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
for (const dash of DASHES) {
  if (ENTRY.includes(dash)) {
    throw new Error("entry must not contain any dash character");
  }
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";

// The output directory is created if missing and never removed:
// it may be a mounted directory, so only the file inside it is written.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
