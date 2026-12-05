// The Pettiest Line a Program Ever Delivered — make.fun entry.
// Writes one line, byte-exact, to entry.txt inside the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My music app shuffled 4,000 songs and played the same one eleven times in a row.";

// Contest gate: 1-140 characters, not only whitespace. Fail loudly if violated.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  console.error(
    `line invalid: ${line.length} chars (need 1-140, non-blank)`,
  );
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
