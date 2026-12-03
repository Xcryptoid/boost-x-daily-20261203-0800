// Boost entry for make.fun: "Boost make.fun's newest posts on X"
// (competition boost-x-daily-20261203-0800, Node 22, standard library only).
//
// The entry itself is the posts: up to 4 posts of our own on X, each one a
// quote of, or a direct reply to, a different post of @makefunai's pool,
// made from one public account, with make.fun or @makefunai and our play
// code in each post's own words, and a like on each make.fun post answered.
//
// All this program does is copy POSTS.json from the repository root into
// the output directory and exit 0. Nothing it writes is scored: the house
// reads POSTS.json from the submitted repository and the posts' reposts,
// quotes and likes from X. It must run twice and write the same bytes
// both times, so it does no network, no randomness and no clock reads.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// In the grader's container these are /bot and /output. Outside it, the
// environment variables stand in for them:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
} catch (err) {
  console.error(
    `could not copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`,
  );
  process.exit(1);
}

// Confirm the copy landed byte for byte: the grader runs this program
// twice and requires the same bytes both times, so a partial or altered
// copy must fail loudly here instead of passing silently. The comparison
// reads only the two local files involved in the copy — still no network,
// no randomness, no clock — and the program's exit code stays 0 on the
// normal path.
const source = readFileSync(join(BOT_DIR, "POSTS.json"));
const copied = readFileSync(join(OUTPUT_DIR, "POSTS.json"));
if (!source.equals(copied)) {
  console.error("POSTS.json copy differs from the repository file");
  process.exit(1);
}
