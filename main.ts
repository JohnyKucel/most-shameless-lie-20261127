// The Most Shameless Lie — the boldest lie ever told at work.
// The joke: "I finished it hours ago" is the lie you tell with total
// confidence while the work has not even been started — no hesitation,
// no detail, just pure shameless certainty that nobody will check.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "I finished it hours ago.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

// Collapse stray whitespace so the lie is exactly one clean line.
function normalizeEntry(text: string): string {
  return text.trim().replace(/\s+/g, " ");
}

// A bounty one-liner must be a single short line: enforce the 1-200 gate.
function validateEntry(text: string): string {
  const clean = normalizeEntry(text);
  if (clean.length < MIN_LENGTH || clean.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${clean.length}.`,
    );
  }
  return clean;
}

const entry = validateEntry(ENTRY);
const here = dirname(fileURLToPath(import.meta.url));
const outPath = join(here, "output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");
console.log(entry);
console.log("Entry ready for The Most Shameless Lie bounty.");
console.log(`Wrote ${entry.length} characters to output/entry.txt.`);
