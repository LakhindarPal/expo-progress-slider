#!/usr/bin/env bun
import { existsSync, rmSync } from "node:fs";
import path from "node:path";

import { resolveBin, runSync, SUBTARGETS } from "./util.ts";

const tsc = resolveBin("tsc");

function runTsc(args: string[] = []) {
  const exitCode = runSync([tsc, ...args]);
  if (exitCode !== 0) {
    process.exit(exitCode);
  }
}

// Clean and build main package
rmSync(path.join(process.cwd(), "build"), { recursive: true, force: true });
runTsc();

// Clean and build any existing subtargets
for (const target of SUBTARGETS) {
  const targetDir = path.join(process.cwd(), target);
  if (existsSync(path.join(targetDir, "tsconfig.json"))) {
    console.log(`Building ${target}`);
    rmSync(path.join(targetDir, "build"), { recursive: true, force: true });
    runTsc(["--build", targetDir]);
  }
}
