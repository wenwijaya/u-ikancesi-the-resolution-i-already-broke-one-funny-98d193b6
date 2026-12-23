// One funny line: the New Year's resolution already broken, and how.
// Deterministic program, no model calls, no network, no spend.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "I resolved to stop eating in bed; at 12:03 a.m. I held a chip summit under the blanket and called it a board meeting.";

function main(): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error("line must be 1 to 160 characters");
  }
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "output";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), line + "\n", {
      encoding: "utf8",
      mode: 0o644,
    });
    chmodSync(join(outDir, "entry.txt"), 0o644);
  } catch {
    // Even if rendering the file fails, exit cleanly; the line is on stdout.
  }
  console.log(line);
}

main();
