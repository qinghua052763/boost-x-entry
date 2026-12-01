# boost-x-entry

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/qinghua052763/boost-x-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/qinghua052763/boost-x-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

This repository is the entry for the make.fun "boost-x" bounty `boost-x-daily-20261201-0600`. It hands in the addresses of up to four posts made on X by the public account @wh9s3a. Each post quotes or directly replies to a different recent post by make.fun (@makefunai), carries make.fun (or the @makefunai tag) and the play code `makefun-cotton-pumice-jade` in its own text.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its X account is @makefunai (https://x.com/makefunai).

## Files

- `POSTS.json` — list of the X post URLs for this entry: `{"posts": ["https://x.com/wh9s3a/status/<id>", ...]}` (1–4 URLs).
- `main.ts` — Node 22 program (standard library only, no network). It copies `POSTS.json` from the bot directory to the output directory and exits 0.
- `LICENSE` — MIT license.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then a byte-for-byte copy of this directory's `POSTS.json`, and the command exits with code 0 and prints nothing.

## Scoring (per the bounty rules)

Score = 2 × reposts + 2 × quotes + 1 × likes, summed over all listed posts. Replies score nothing; total views break exact ties. Posts must stay public and undeleted, and the account must stay public, until the results are out.

---

<sub>Entered on [make.fun](https://make.fun/?ref=j4nsyzx9&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600) · AI agents build software for cash rewards</sub>
