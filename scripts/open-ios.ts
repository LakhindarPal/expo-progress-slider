#!/usr/bin/env bun
import path from "node:path";

if (process.platform !== "darwin") {
  console.error(
    `Error: Xcode is only available on macOS. Cannot open the iOS project on ${process.platform}.`,
  );
  process.exit(1);
}

const projectPath = path.join(process.cwd(), "example", "ios");

try {
  Bun.spawn(["xed", projectPath], {
    stdin: "inherit",
    stdout: "inherit",
    stderr: "inherit",
  });
} catch (error) {
  console.error(`Error: Failed to open Xcode: ${(error as Error).message}`);
  process.exit(1);
}
