import { spawnSync } from "child_process";
import type { SpawnSyncOptions } from "child_process";

// On Windows, executables like `tsc` and `jest` are `.cmd` batch files and cannot be
// spawned directly — they require shell: true to resolve. On Unix, shell: true is
// unnecessary.
export function spawnSyncWithAutoShell(command: string, args: string[], options: SpawnSyncOptions) {
  return spawnSync(command, args, { ...options, shell: process.platform === "win32" });
}
