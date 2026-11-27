// SPDX-License-Identifier: MIT
// makefun-x-reposts-02 entry: copy POSTS.json to /output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const sourcePath: string = join(here, "POSTS.json");
const outDir: string = "/output";
const outPath: string = join(outDir, "POSTS.json");

const text: string = readFileSync(sourcePath, "utf8");

function fail(message: string): never {
  console.error(`invalid POSTS.json: ${message}`);
  process.exit(1);
}

let data: unknown;
try {
  data = JSON.parse(text);
} catch {
  fail("not valid JSON");
}
if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail("top level must be an object with a posts array");
}
const posts: unknown = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("posts must be an array");
}
if (posts.length < 1 || posts.length > 15) {
  fail(`posts must contain 1-15 entries, got ${posts.length}`);
}
for (const post of posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    fail(`every post must be an https://x.com/ URL string, got ${JSON.stringify(post)}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, text);
console.log(`copied POSTS.json to ${outPath}`);
