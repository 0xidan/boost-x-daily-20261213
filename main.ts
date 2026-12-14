// Ledger keeper for boost-x-daily-20261213-2000.
//
// The entry is up to four posts on X from @zhikayru, each quoting a
// different @makefunai post from this edition's pool (post id
// 2130763312912814529 and everything after it). POSTS.json names the
// entry posts. This program validates that list locally, with no
// network: every address must name an X post, no post may be named
// twice under different spellings, all posts must come from one
// account, none may be @makefunai's own, none may sit at or below
// the pool floor, and there may be at most four. A clean list is
// copied to the output directory byte for byte and the program
// exits 0; any fault is reported, nothing is copied, exit 1.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const raw = readFileSync(join(botDir, "POSTS.json"));

let data: unknown;
try {
  data = JSON.parse(raw.toString("utf8"));
} catch {
  console.error("POSTS.json is not valid JSON");
  process.exit(1);
}

const list =
  data !== null &&
  typeof data === "object" &&
  Array.isArray((data as { posts?: unknown }).posts)
    ? ((data as { posts: unknown[] }).posts as unknown[])
    : null;
if (list === null) {
  console.error('POSTS.json must be {"posts": [...]}');
  process.exit(1);
}

const FLOOR = 2130763312912814529n;
const faults: string[] = [];
if (list.length > 4) faults.push(`${list.length} posts named, at most 4 allowed`);
if (list.length === 0) faults.push("no posts named yet");

const seen = new Set<string>();
const accounts = new Set<string>();

for (const item of list) {
  if (typeof item !== "string") {
    faults.push(`entry is not an address string: ${JSON.stringify(item)}`);
    continue;
  }
  let url: URL;
  try {
    url = new URL(item);
  } catch {
    faults.push(`not a URL: ${item}`);
    continue;
  }
  const host = url.hostname.toLowerCase().replace(/^(www\.|mobile\.)/, "");
  const seg = url.pathname.split("/").filter((s) => s !== "");
  const shaped =
    (host === "x.com" || host === "twitter.com") &&
    seg.length === 3 &&
    seg[1] === "status" &&
    /^\d+$/.test(seg[2]);
  if (!shaped) {
    faults.push(`address names no X post: ${item}`);
    continue;
  }
  const handle = seg[0].toLowerCase();
  const id = seg[2];
  if (seen.has(id)) faults.push(`post ${id} named twice`);
  seen.add(id);
  accounts.add(handle);
  if (handle === "makefunai") faults.push(`post ${id} is @makefunai's own`);
  if (BigInt(id) <= FLOOR) faults.push(`post ${id} is not above the pool floor`);
}

if (accounts.size > 1) {
  faults.push(`posts span more than one account: ${[...accounts].join(", ")}`);
}

if (faults.length > 0) {
  for (const f of faults) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
console.log(
  `ok: ${list.length} post(s) from @${[...accounts][0]}, copied byte for byte`,
);
