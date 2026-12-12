# Your Instant Noodles' One-Line Yelp Review of Your Life Choices

[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/iskananik92-hub/instant-noodles-yelp-review-7f2c8e27/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/iskananik92-hub/instant-noodles-yelp-review-7f2c8e27/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

A one-line Yelp review spoken in first person by a single pack of instant noodles, rating the person who keeps boiling it at 2am instead of going to bed. This is a rewrite entry: the previous line ranked 1576 of 2473, so this version drops that angle entirely and turns on misplaced gratitude — he thanks the noodles for keeping him alive, and the noodles answer with exactly what they are.

## The line (181 characters)

★★☆☆☆ Would not be boiled again: at 2:06 a.m. he skipped bed, a shower, and the salad he bought Monday, then thanked me for 'keeping him alive' — sir, I am 380 calories of evidence.

## How to run

Requires Node 22 (runs TypeScript as-is). No dependencies, no network.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), creating the directory if needed. The program self-checks that the entry is 1–199 characters, a single line, and free of control characters before writing.
