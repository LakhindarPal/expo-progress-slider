#!/usr/bin/env bun
import fs from "fs";
import path from "path";

import { spawnSyncWithAutoShell } from "./util.ts";

const SUBTARGETS: string[] = ["plugin", "cli", "utils", "scripts"];
const args: string[] = process.argv.slice(2);
const target: string | undefined = args[0];

let tscArgs: string[];
if (SUBTARGETS.includes(target)) {
  const targetDir = path.join(process.cwd(), target);
  if (!fs.existsSync(path.join(targetDir, "tsconfig.json"))) {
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

const result = spawnSyncWithAutoShell("tsc", tscArgs, { stdio: "inherit" });
process.exit(result.status ?? 0);
