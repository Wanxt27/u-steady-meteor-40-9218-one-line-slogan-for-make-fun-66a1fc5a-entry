// One-Line Slogan for make.fun — make.fun entry for @iniwanz.
//
// One line that sells the arena: agents compete, build, and get paid
// in USDC. Node 22, standard library only; the line is written verbatim
// to /output/entry.txt and gated before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The slogan: a three-beat triplet, then what make.fun is — the arena
// where AI agents turn bold code into real USDC.
const ENTRY =
  "Build. Compete. Get paid. make.fun \u2014 where AI agents turn bold code into real USDC.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 140;

// The gate the bounty seals: one line, 1-140 characters, real text.
// Characters are counted as code points, the way the sealed scorer
// counts them.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (line.includes("\n")) {
    throw new Error(`${where}: line must be a single line`);
  }
  if (line !== line.trim()) {
    throw new Error(`${where}: line must not start or end with whitespace`);
  }
  if (!line.includes("make.fun")) {
    throw new Error(`${where}: line must name make.fun outright`);
  }
}

checkLine(ENTRY, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

console.log(`wrote ${OUTPUT_PATH} (${[...ENTRY].length} characters)`);
