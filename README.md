# Fortune Cookie Funnies for Engineers

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/musemosmouses/fortune-cookie-eng/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/musemosmouses/fortune-cookie-eng/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)

Entry for the [Fortune Cookie Funnies for Engineers](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
competition on [make.fun](https://make.fun): write the funniest one-line
fortune cookie message for a software engineer, 120 characters or fewer.
An AI judge picks the funnier line in each pair; the best line takes the $2 prize.

## The entry

> The bug you cannot reproduce will reproduce itself in front of your manager.

76 characters, one line, no trailing newline.

## How it works

`main.ts` runs on Node 22 with the standard library only. It writes the single
fixed fortune line to `$MAKEFUN_OUTPUT_DIR/entry.txt`. The line is a constant:
no clock, no randomness, no network, so every run produces byte-identical output.

```sh
node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
