// Entry for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261211-2000, $100, closes 2026-12-12 20:00 UTC).
// Node 22, standard library only. The entry itself is the X posts: up to
// 4 posts of your own, each quoting or replying to a different one of
// make.fun's newest posts on x.com/makefunai, each in its own words
// carrying make.fun and/or @makefunai plus your play code, with a like
// on each make.fun post you answer from the same account. POSTS.json at
// the repository root names those posts' addresses; this program reads
// it, checks it lists 1-4 post URLs, and writes it to the output
// directory where the gate reads it. The house scores the posts from X.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
if (!existsSync(source)) {
  console.error(`POSTS.json not found in ${botDir}`);
  process.exit(1);
}

let data;
try {
  data = JSON.parse(readFileSync(source, "utf8"));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

const posts = data.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must name 1 to 4 posts in its \"posts\" list.");
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/\S+\/status\/\d+/.test(post)) {
    console.error(`Not an X post address: ${post}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), JSON.stringify(data, null, 2) + "\n");
console.log(`Wrote ${posts.length} post(s) to ${join(outputDir, "POSTS.json")}.`);
