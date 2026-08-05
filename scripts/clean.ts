#!/usr/bin/env bun
import fs from "fs";
import path from "path";

const SUBTARGETS: string[] = ["plugin", "cli", "utils", "scripts"];
const target: string | undefined = process.argv[2];

if (target && SUBTARGETS.includes(target)) {
  fs.rmSync(path.join(process.cwd(), target, "build"), { recursive: true, force: true });
} else {
  fs.rmSync(path.join(process.cwd(), "build"), { recursive: true, force: true });
}
