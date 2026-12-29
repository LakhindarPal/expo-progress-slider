#!/usr/bin/env bun
import { existsSync } from "node:fs";
import path from "node:path";

import { runSync, SUBTARGETS } from "./util.ts";

let args = process.argv.slice(2);
const hasArg = (name: string) => args.some((arg) => arg === name || arg.startsWith(`${name}=`));

if (args[0] && (SUBTARGETS as readonly string[]).includes(args[0])) {
  const target = args[0];
  const targetDir = path.join(process.cwd(), target);
  const restArgs = args.slice(1);
  args = ["--rootDir", target];

  if (existsSync(path.join(targetDir, "jest.config.js"))) {
    args.push("--config", `${target}/jest.config.js`);
  }
  args.push(...restArgs);
}

if (
  process.stdout.isTTY &&
  !process.env.CI &&
  !process.env.EXPO_NONINTERACTIVE &&
  !args.includes("--watch")
) {
  args.push("--watch");
}

const isWatchMode = args.includes("--watch") || args.includes("--watchAll");

if (!isWatchMode) {
  if (!hasArg("--runInBand") && !hasArg("--maxWorkers")) {
    args.push("--runInBand");
  }
  if (!hasArg("--ci")) {
    args.push("--ci");
  }
}

if (!args.includes("--logHeapUsage")) {
  args.push("--logHeapUsage");
}

const jestEntry = path.join(process.cwd(), "node_modules", "jest", "bin", "jest.js");
process.exit(runSync([process.execPath, jestEntry, ...args]));
