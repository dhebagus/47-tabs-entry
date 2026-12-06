import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I opened 47 tabs to fix one typo because tab 3 proved it was load-bearing, tab 19 found the same typo in the Constitution, and tab 47 is a search for how to close tabs.";

// Gate guard: the sealed scorer requires UTF-8 text of 1-200 chars,
// not only whitespace, with no newline inside the line.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error("entry line fails the 1-200 char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
