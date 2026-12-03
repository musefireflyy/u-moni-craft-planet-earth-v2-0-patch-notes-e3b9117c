// Planet Earth v2.0 Patch Notes — entry program.
// Writes the one-line patch note to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Fixed: rain no longer starts the moment you leave without an umbrella. Known issue: it now starts the moment you wash the car.";

// The gate allows 1 to 180 characters; fail loudly instead of
// submitting an over-long line that would score 0.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry is ${ENTRY.length} chars, cap is 180`);
}

// The brief wants one line: no line break smuggled into the text.
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${dir}/entry.txt`);
