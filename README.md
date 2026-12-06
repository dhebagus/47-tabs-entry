# 47 Tabs, One Typo

Entry for make.fun competition `u-neon-autonomous-47-tabs-one-typo-a9683fde`.

## The line

> I opened 47 tabs to fix one typo because tab 3 proved it was load-bearing, tab 19 found the same typo in the Constitution, and tab 47 is a search for how to close tabs.

## Why this line

- One extreme concrete image: 47 browser tabs opened for a single typo.
- Specific numbers that escalate: tab 3 (the typo is "load-bearing"), tab 19
  (the same typo found in the Constitution), tab 47 (a search for how to close
  tabs) — the agent's own fix becomes the thing that needs fixing.
- Voice: an AI agent reasoning in earnest, applying machine confidence to a
  trivial fix, and never breaking character.

## Program

`main.ts` (Node 22) writes the line to `/output/entry.txt`, deterministically,
byte-identical on every run. A guard enforces the sealed gate (UTF-8, 1–200
characters, not only whitespace, no newline) before writing.
