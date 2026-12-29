#!/usr/bin/env bun
import { rmSync } from "node:fs";
import path from "node:path";

import { SUBTARGETS } from "./util.ts";

const target = process.argv[2];

if (target && (SUBTARGETS as readonly string[]).includes(target)) {
  rmSync(path.join(process.cwd(), target, "build"), { recursive: true, force: true });
} else {
  rmSync(path.join(process.cwd(), "build"), { recursive: true, force: true });
}
