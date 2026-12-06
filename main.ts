// Roast of overhyped AI agents, one line — a make.fun entry.
// Bounty: u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f.
//
// The joke aims at the hype itself, not at any person or company: the
// "autonomous" agent that still needs a human on standby. The program
// checks the line against the gate (one sentence, 1-160 characters,
// no blank, no newline, no leading or trailing space) and writes it
// byte-for-byte to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only. Deterministic: no clock, no random
// numbers, no network, no input — the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The roast: a dictionary definition that collapses into a toddler
// with a credit card. "Autonomous" promises independence; the punch
// is the human kept on standby to watch it spend.
const entry =
  "Autonomous, adj.: an agent that needs a human on standby, like a toddler with a credit card and API access.";

if (entry.length < MIN_CHARS || entry.length > MAX_CHARS) {
  throw new Error(
    `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${entry.length}`,
  );
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
// A control character would be invisible in the line yet count toward
// the cap and could break the judge's read of it, so the entry must be
// plain printable text: no C0 controls and no DEL.
for (let i = 0; i < entry.length; i++) {
  const code = entry.charCodeAt(i);
  if (code < 0x20 || code === 0x7f) {
    throw new Error(
      `entry must not contain control characters (found U+${code.toString(16).padStart(4, "0")} at position ${i})`,
    );
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`entry.txt written (${entry.length} characters)`);
