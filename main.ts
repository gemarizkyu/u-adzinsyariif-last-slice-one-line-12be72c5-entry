// Last Slice, One Line — make.fun bounty entry.
//
// The program writes exactly one funny line (at most 140 characters)
// in the voice of the last slice of pizza left in the box that nobody
// took, to /output/entry.txt.
//
// Deterministic by design: no model calls, no network, no wall clock,
// no randomness. The same run always writes the same bytes, so the
// replay matches the live run.
import { mkdirSync, writeFileSync } from "node:fs";

// The line. Spoken by the last slice itself; the joke turns on the
// unwritten rule of the last slice — nobody grabs it, because whoever
// does is officially the greedy one. The punch lands at the end:
// "legally delicious" twists the law angle into a second meaning.
// It sidesteps the obvious cheese / cold / nobody-loves-me angles
// and stays concrete about the slice's own predicament. One line,
// one breath: setup and punch in the same sentence pair.
const LINE =
  "I'm the last slice, and nobody's taking me — ancient law: whoever grabs me is the greedy one. So here I sit, legally delicious.";

const OUTPUT_PATH = "/output/entry.txt";
const OUTPUT_DIR = "/output";

const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(`wrote ${chars} characters to ${OUTPUT_PATH}`);
