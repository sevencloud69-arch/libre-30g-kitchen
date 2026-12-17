// LIBRE, 30 GRAMS — kitchen perfumery inspired-by recipe.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mock-judge winner A of 4; improvement applied: label date + eye/broken-skin safety.
const text =
  "Inspired-by Libre, 30g bottle (not original): lavender oil 1.2g, mandarin 0.8g, blackcurrant 0.5g, petitgrain 0.4g, orange blossom 0.9g, jasmine 0.6g, musk 0.7g, vanilla 0.5g, cedar 0.4g, ambergris accord 0.2g, perfumer's alcohol 23.8g. 1. Weigh oils into glass, add alcohol, swirl. 2. Seal dark 14 days, shake daily. 3. Rest 2 days, bottle and label with date. Patch-test one spray on inner elbow, wait 24h; stop if irritated. Keep away from eyes and broken skin.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to entry.txt`);
