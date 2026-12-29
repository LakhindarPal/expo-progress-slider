#!/usr/bin/env bun
import { existsSync } from "node:fs";
import path from "node:path";

import { resolveBin, runSync, SUBTARGETS } from "./util.ts";

const args = process.argv.slice(2);
const target = args[0];

let tscArgs: string[];
if (target && (SUBTARGETS as readonly string[]).includes(target)) {
  const targetDir = path.join(process.cwd(), target);
  if (!existsSync(path.join(targetDir, "tsconfig.json"))) {
    console.log(`tsconfig.json not found in ${target}, skipping build for ${target}`);
    process.exit(0);
  }
  tscArgs = ["--build", targetDir, ...args.slice(1)];
} else {
  tscArgs = [...args];
}

if (
  process.stdout.isTTY &&
  !process.env.CI &&
  !process.env.EXPO_NONINTERACTIVE &&
  !tscArgs.includes("--watch")
) {
  tscArgs.push("--watch");
}

process.exit(runSync([resolveBin("tsc"), ...tscArgs]));
