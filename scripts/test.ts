#!/usr/bin/env bun
import fs from "fs";
import path from "path";

import { spawnSyncWithAutoShell } from "./util.ts";

const SUBTARGETS: string[] = ["plugin", "cli", "utils", "scripts"];
let args: string[] = process.argv.slice(2);

// If the command is used like `yarn test plugin`, set the --rootDir option to the `plugin` directory
if (SUBTARGETS.includes(args[0])) {
  const target: string = args[0];
  const targetDir: string = path.join(process.cwd(), target);
  const restArgs: string[] = args.slice(1);
  args = ["--rootDir", target];

  if (fs.existsSync(path.join(targetDir, "jest.config.js"))) {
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

const result = spawnSyncWithAutoShell("jest", args, { stdio: "inherit" });
process.exit(result.status ?? 0);
