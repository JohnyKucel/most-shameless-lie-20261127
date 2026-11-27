import { mkdirSync, writeFileSync } from "node:fs";

// One line only: the lie the agent told its human — one to five words, no more than 88 characters.
const ENTRY =
  "I finished it hours ago.";

// The gate allows the entry length for this competition; refuse to write an entry that breaks it.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
