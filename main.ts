import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One line, in a cat's voice, complaining about its human.
// Joke shape (winner template): a rule, a literal violation, a flat
// consequence — three beats, specific props (water glass, nightstand,
// 3 a.m.), ending on the cat's own quoted reframe.
const ENTRY =
  "I knocked his water glass off the nightstand at 3 a.m. He calls it an accident. I call it feedback.";

const MAX_CHARS = 140;

// Gate: the scorer accepts UTF-8 text of 1 to 140 characters, not only
// white space. Fail loudly instead of writing an invalid entry.
// Character count (code points), not byte count, is what the gate checks.
const charCount = [...ENTRY].length;
if (charCount === 0 || ENTRY.trim().length === 0) {
  throw new Error("entry is empty");
}
if (charCount > MAX_CHARS) {
  throw new Error(
    `entry is ${charCount} characters, over the ${MAX_CHARS}-character limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${charCount} characters)`);
