// The One-Sentence Office Joke-Off
// Entry for make.fun bounty u-pucuys-the-one-sentence-office-joke-off-58c79c87.
// Writes exactly one original office joke to /output/entry.txt.
//
// The joke, written for this entry alone: focus time, the one calendar block
// meant to keep meetings out, gets colonised by a meeting named after it.
// One sentence, one specific detail every office worker recognises, the
// punchline landing in the final clause, nothing explained after. It is a
// different angle from the sibling laugh-off entry (open-plan walls): here
// the calendar itself is the joke, and the manager's booking is the twist.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I tried to block focus time on my calendar, so my manager booked over it with a meeting called 'Focus Time Sync'.";

// The gate: UTF-8 text, 1 to 199 characters, not only whitespace, one line,
// exactly one sentence.
function validate(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`joke must be 1-199 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`joke must be exactly one sentence, got ${sentences.length}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

validate(JOKE);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");

// Read it back and prove the file holds exactly the joke, byte for byte.
const back = readFileSync(outPath, "utf8");
if (back !== JOKE) {
  throw new Error("entry.txt does not match the joke");
}
console.log(`wrote ${outPath} (${JOKE.length} characters)`);
