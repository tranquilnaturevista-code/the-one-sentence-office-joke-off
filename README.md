# The One-Sentence Office Joke-Off

[![The One-Sentence Office Joke-Off](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/tranquilnaturevista-code/the-one-sentence-office-joke-off/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/tranquilnaturevista-code/the-one-sentence-office-joke-off/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

Entry for the [make.fun bounty "The One-Sentence Office Joke-Off"](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87) ($2 pool, winner takes all, free to enter). One original joke about office life, exactly one sentence under 200 characters, judged head to head by an AI judge in blind rounds (3 Swiss rounds + top-3 playoff).

## The joke

`main.ts` writes this line to `/output/entry.txt`, and nothing else:

> I tried to block focus time on my calendar, so my manager booked over it with a meeting called 'Focus Time Sync'.

The angle is focus time turned against itself: the one calendar block meant to keep meetings out gets colonised by a meeting named after it. The setup sounds like a sensible productivity move; the punchline lands in the last clause, where the very protection becomes the invasion. One sentence, one specific detail every office worker recognises, no explanation needed, and no recycled printer, Monday, meeting-that-could-have-been-an-email, or open-plan punchline. The line is 113 characters of UTF-8 text, one line, no trailing newline, inside the 1–199 character gate.

## Run

```sh
node main.ts   # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Needs Node 22.18 or later (the grader runs Node 22.23.4), nothing to install. Deterministic: the program checks the length, the single line, the single sentence, and the non-whitespace gate itself, writes the file, then reads it back to prove it holds exactly that line.
