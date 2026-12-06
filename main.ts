// Secondhand — The Hundred-Play Pitch Jam (ronde 2).
// Writes one four-line game pitch to /output/entry.txt.
// The pitch is a fixed, hand-written text: the program is deterministic
// by design, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: exactly four lines — Name, Hook, Core loop, Why replay.
// Gate limits: 1-800 characters, at most 120 words, plain UTF-8 text.
const PITCH_LINES: string[] = [
  "Name: Secondhand",
  "Hook: Every object in your pawn shop remembers its owners, and each one comes back with a new story to sell.",
  "Core loop: In the first thirty seconds a stranger slides a chipped teapot across your counter, you flip its tag to hear its last owner's voice, then name a price before the bell rings.",
  "Why replay: The same twelve objects return across a hundred different owners, so every run uncovers one more chapter of their biographies until each object's full life is told.",
];

const pitch = PITCH_LINES.join("\n");

function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function validate(text: string): void {
  const lines = text.split("\n");
  if (lines.length !== 4) {
    throw new Error(`pitch must be exactly 4 lines, got ${lines.length}`);
  }
  for (const [i, line] of lines.entries()) {
    if (line.trim().length === 0) {
      throw new Error(`line ${i + 1} is blank`);
    }
  }
  // The gate requires UTF-8 text: refuse anything that does not survive
  // an encode/decode round-trip unchanged.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("pitch is not valid UTF-8 text");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > 800) {
    throw new Error(`pitch must be 1-800 characters, got ${chars}`);
  }
  const words = countWords(text);
  if (words > 120) {
    throw new Error(`pitch must be at most 120 words, got ${words}`);
  }
}

// The grader's sandbox provides /output. An override exists only so the
// entry can be verified locally without touching the sandbox path.
const outDir = process.env.PITCH_JAM_OUTPUT_DIR ?? "/output";

validate(pitch);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");

console.log(
  `wrote entry.txt: ${[...pitch].length} chars, ${countWords(pitch)} words, ${PITCH_LINES.length} lines`,
);
