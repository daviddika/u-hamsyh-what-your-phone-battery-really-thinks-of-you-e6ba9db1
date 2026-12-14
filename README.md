# u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1

[![make.fun · u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![Rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/daviddika/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![Reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/daviddika/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

An entry for [What Your Phone Battery Really Thinks of You Wins](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1) on make.fun: one line from a battery on its last 3%. The drafts that lost complained in general — tabs, routines, lunch filmed from four angles. The winner keeps a single witness detail, an ex's story checked at 2 a.m., and lets the battery deliver the verdict deadpan: that was the choice, and this is the charge it bought.

## The line

> I'm dying at 3% because you checked your ex's story at 2 a.m. instead of charging me; hope that closure was worth it.

(23 words, 117 characters, one line.)

## How it works

`main.ts` (Node.js, standard library only, no network) reads the line from `entry.txt` in this repository, validates it — non-blank, exactly one line, at most 25 words and 200 characters — and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, or to `/output/entry.txt` when that variable is not set. The text is fixed, so repeated runs produce byte-identical output.

## Run it

```sh
node main.ts
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
