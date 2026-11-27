// Copies POSTS.json from the repository directory to the output directory.
// The house reads the posts named in POSTS.json itself; this program only
// has to place the file where the grader looks for it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"));
const parsed = JSON.parse(raw.toString("utf8"));
if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  throw new Error("POSTS.json must be an object with a posts list");
}
const posts = parsed.posts;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 15 ||
  posts.some((post) => typeof post !== "string")
) {
  throw new Error("POSTS.json posts must be a list of 1 to 15 post addresses");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
