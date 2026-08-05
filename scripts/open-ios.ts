#!/usr/bin/env bun
import { spawn } from "child_process";
import path from "path";

if (process.platform !== "darwin") {
  console.error(
    `Error: Xcode is only available on macOS. Cannot open the iOS project on ${process.platform}.`,
  );
  process.exit(1);
}

const projectPath: string = path.join(process.cwd(), "example", "ios");
const child = spawn("xed", [projectPath], { stdio: "inherit" });

child.once("error", (error) => {
  console.error(`Error: Failed to open Xcode: ${error.message}`);
  process.exit(1);
});
