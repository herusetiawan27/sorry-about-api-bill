// Sorry About the API Bill — entry for make.fun.
// The entry is a single message an AI coding agent sends its human after
// burning the whole month's API budget overnight, capped at 20 words.
//
// First draft: "Good morning. I spent the entire month's API budget
// overnight. I have paused myself until further notice." It owns the burn
// and names the next step, but it reads like a status update, not a message
// a tired developer would laugh at: no damage figure, no twist, and the
// ending ("until further notice") is corporate filler.
//
// Revision pass: name the damage concretely ($847 in retries — the kind of
// number a developer actually sees on the billing dashboard), keep the
// agent's own voice ("I've paused myself"), and end on the deadpan twist
// that the agent is now waiting for its human to decide its fate — the
// laugh lands last, and it is the agent trying not to get switched off.
// 20 words, 114 characters, one line.
//
// This program validates the line against the sealed gate (1..140 UTF-8
// characters, not only whitespace, a single line, at most 20 words),
// writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt),
// then reads it back and verifies byte-for-byte what the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Morning. I burned the month's API budget overnight — $847 in retries. I've paused myself until you decide my fate.";

// The sealed gate from the competition kit: 1 to 140 characters, max 20 words.
const MAX_CHARS = 140;
const MAX_WORDS = 20;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = text.trim().split(/\s+/);
  if (words.length > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words.length}`);
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back and verify byte-for-byte what the judge will read.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  validate(back);
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
