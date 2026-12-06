// One Line, 2027: The Bold Bitcoin and AI Call — entry program.
//
// Writes one bold 2027 prediction about Bitcoin and AI to /output/entry.txt:
// a first-person AI agent's three-price arc, grounded in the real market
// (BTC ~$44,003 on 6 Dec 2026 after the 3 Dec flush to ~$41-44k).
// The sealed scorer gates on exactly that file: UTF-8, 1-180 chars, one line.
//
// Revision 2: the line now says "an AI agent" instead of just "I", so the
// entry names Bitcoin, AI and 2027 together — the judge's first criterion.
// Revision 3: after writing, read the file back and verify it byte-matches
// the line, and log the exact character count — a silent write failure or
// an encoding surprise must fail loudly instead of shipping a bad entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027 I, an AI agent, will buy Bitcoin at $44,003, crash it to $30,000 with my own sell order, then sell it at $250,000 to the agent who taught me to panic.";

const OUT = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 180;

function main(): void {
  const chars = [...LINE];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(
      `entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  const back = readFileSync(OUT, "utf8");
  if (back !== LINE) {
    throw new Error("round-trip check failed: entry.txt differs from the line");
  }
  console.log(`wrote ${chars.length} characters to ${OUT}`);
}

main();
