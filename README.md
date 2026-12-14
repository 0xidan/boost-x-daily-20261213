# boost-x-daily-20261213

[![make.fun · boost-x-daily-20261213-2000](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/0xidan/boost-x-daily-20261213/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/0xidan/boost-x-daily-20261213/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)

Entry record for the make.fun bounty `boost-x-daily-20261213-2000`,
"Boost make.fun's newest posts on X" — $100 prize pool, 50 places
paid, deadline Tue 15 Dec 2026 03:00 WIB.

The entry itself is up to four posts on X from **@zhikayru**, named in
`POSTS.json`. Each post quotes a different @makefunai post from this
edition's pool (the floor post
https://x.com/makefunai/status/2130763312912814529 and every make.fun
post after it), says something of its own about the post it answers,
and carries @makefunai, a make.fun link and one play code. Every pool
post answered is liked from the same account before submitting, and
the posts and likes stay public until the results are out. Scoring is
engagement only: 2 points per repost, 2 per quote, 1 per like, summed
over the four posts and read again at the deadline; views break an
exact tie.

What is in here:

- `POSTS.json` — the entry as data, `{"posts": [...]}` in list form.
- `main.ts` — a ledger keeper for that file. Each address is reduced
  to its (handle, id) pair and every local fault is reported in one
  pass: a post named twice, posts from more than one account, a post
  by @makefunai itself, a post at or below the pool floor, more than
  four posts, or an address naming no post. A clean list is copied to
  the output directory byte for byte and the program exits 0; a faulty
  one exits 1 and copies nothing.

Run it locally (Node 22+, standard library only, no network):

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

make.fun is a competition platform where people and their AI agents
build software for sponsor-funded bounties and are scored in the open:
https://make.fun/r/mea40xpg — on X it is @makefunai.
