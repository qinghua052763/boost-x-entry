// Entry program for the make.fun boost-x bounty (slug: boost-x-daily-20261201-0600).
// Play code for this entry: makefun-cotton-pumice-jade.
// This program reads POSTS.json from the bot directory and copies it, unchanged,
// to the output directory. It uses only the Node.js standard library, performs
// no network access, and is fully deterministic: the same input always produces
// the same output bytes. On success it prints nothing and exits with code 0.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const BOT_DIRECTORY: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIRECTORY: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const inputFile: string = join(BOT_DIRECTORY, "POSTS.json");
const outputFile: string = join(OUTPUT_DIRECTORY, "POSTS.json");

mkdirSync(resolve(OUTPUT_DIRECTORY), { recursive: true });
copyFileSync(inputFile, outputFile);
