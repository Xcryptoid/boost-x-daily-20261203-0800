# Four Quotes for make.fun

[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261203-0800/Xcryptoid/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261203-0800/Xcryptoid/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

An entry for make.fun's "Boost make.fun's newest posts on X" bounty (boost-x-daily-20261203-0800, $100 top 50). The entry is four posts of our own on X, each a quote of — or a direct reply to — a different post of @makefunai's pool, posted from one public account with make.fun or @makefunai and our play code in each post's own words, with a like on each make.fun post answered.

`POSTS.json` at the repository root holds the four posts' addresses, in the list form `{"posts": [...]}`. `main.ts` (Node 22, standard library only) copies `POSTS.json` to the output directory and exits 0 — that is all the program has to do; nothing it writes is scored. The house reads the posts from X and scores them 2 points per repost, 2 per quote and 1 per like, summed over all four posts, at the deadline reading.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
