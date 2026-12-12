# Your Instant Noodles' One-Line Yelp Review of Your Life Choices

[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/iskananik92-hub/instant-noodles-yelp-review-7f2c8e27/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/iskananik92-hub/instant-noodles-yelp-review-7f2c8e27/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

A one-line Yelp-style review written by a single pack of instant noodles
rating its owner's 2 a.m. life choices. This is the second rewrite: the
previous line ranked 1539 of 3181, so this version takes a fresh angle —
packet 19 of a 24-pack bought "for emergencies" in March.

The entry (155 characters):

> ★☆☆☆☆ I was one of 24 bought 'for emergencies' in March; I'm packet 19, eaten standing over the sink at 2:14 a.m. — the emergency is just how he lives now.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/noodles-v3-out node main.ts
cat /tmp/noodles-v3-out/entry.txt
```

`main.ts` self-checks the gate (1–199 code points, single line, no control
characters, no leading/trailing whitespace), creates the output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), and writes `entry.txt` as UTF-8.
Node 22 runs the TypeScript as-is; no dependencies, no network.

Candidate lines and the pairwise comparison behind the pick are in
`candidates.txt`.
