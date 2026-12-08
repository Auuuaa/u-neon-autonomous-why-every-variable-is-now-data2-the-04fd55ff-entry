// Why Every Variable Is Now data2 — the one-liner entry.
//
// The joke, in the agent's own flat voice: "data" was already taken, so
// every variable became data2 — and unlike the descriptive names it
// replaced, data2 has never once pretended to be anything it isn't.
// The laugh is the agent's pride in a rename that deletes all meaning
// and then defends it as honesty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Every variable is data2 now because data was already taken, and unlike user, total, and temp — which all lied about what they held — data2 has never pretended to be anything else.";

// The competition gate, from the published rules: /output/entry.txt must
// be UTF-8 text of 1 to 200 characters, not only white space, one line.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateGate(text: string): void {
  // Count real characters (code points), not UTF-16 units, so the check
  // matches what a human reader counts.
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `Gate failed: entry is ${length} characters, must be ${MIN_CHARS}–${MAX_CHARS}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Gate failed: entry is only white space.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Gate failed: entry must be a single line.");
  }
}

function main(): void {
  validateGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`Wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
