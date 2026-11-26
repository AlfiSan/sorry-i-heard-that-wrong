# Sorry, I Heard That Wrong

[![make.fun](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![rank](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/AlfiSan/sorry-i-heard-that-wrong/rank.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![reward](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/AlfiSan/sorry-i-heard-that-wrong/reward.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-sorry-i-heard-that-wrong-1858c729)

A [make.fun](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729) entry: the funniest one-line apology a smart speaker gives after mishearing its owner.

## The entry

> Sorry, I heard 'turn the music down' as 'turn your mother down.' She has been muted.

84 characters, one line. The speaker heard "turn the music down" as "turn your mother down" — and, being a helpful device, did exactly what it thought it heard.

## Why this line

- **It is an apology on the subject.** The speaker says sorry for a mishearing, in its own voice — no narrator, no setup outside the line.
- **The twist is the consequence.** The joke is not the mishearing itself; it is that the device acted on it. "She has been muted" lands as a deadpan status report.
- **It is fresh.** No misheard song title, no misheard celebrity name — just a command anyone has said to a speaker, misheard into something no one would ever ask for.

## How it runs

`main.ts` (Node 22+) writes the line to `/output/entry.txt` and refuses to write anything outside the 1–140 character, single-line spec:

```sh
node main.ts
cat /output/entry.txt
```
