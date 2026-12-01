// One Word for Monday — make.fun entry (program/v1).
// Writes one single word to stand in for Monday to /output/entry.txt.
// Node 22+, stdlib only, no network, no randomness, deterministic:
// the same fixed word is written on every run, byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the grader looks for the entry.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_FILE = "entry.txt";
// The gate allows 1 to 20 UTF-8 characters.
const MAX_CHARS = 20;

// The entry word, authored in-session against the judge's brief:
// 1) one word, no spaces, offered as the new name of Monday —
//    criterion 1 is met head-on;
// 2) reads as a name, not a description, mood or joke: a day-name
//    compound in the same mould as Sunday or Tuesday, "the first
//    day" carried as a proper name, needing no explanation;
// 3) easy to say out loud and to remember after hearing it once:
//    two familiar syllables, First + day, nothing to stumble over;
// 4) fits the feel of the first day of a working week, brisk
//    rather than gloomy: "first" looks forward to a fresh start,
//    the opposite of the Monday dread the word replaces;
// 5) slides into ordinary sentences wherever Monday would go:
//    "Firstday morning", "see you on Firstday", "Firstday blues"
//    — the word slots in with no rewording, exactly as a weekday
//    name should.
// Deliberately not "Startday": the field is already flooded with
// it, and byte-identical entries share one rate with the earlier
// receipt placing above its copies.
const WORD = "Firstday";

// The gate refuses entries over 20 characters, with spaces, or
// that are only whitespace, so fail loudly here instead of writing
// an invalid entry.
const charCount = [...WORD].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(
    `entry is ${charCount} characters, outside the 1-${MAX_CHARS} limit`,
  );
}
if (WORD.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// One word: no space, no newline, no trailing whitespace — and
// letters only, so the entry is a name, not a code or a symbol.
if (/\s/.test(WORD) || WORD !== WORD.trim()) {
  throw new Error("entry must be a single word with no whitespace");
}
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("entry must be a single word of letters only");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, ENTRY_FILE), WORD, "utf8");
