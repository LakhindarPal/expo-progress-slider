import { existsSync } from "node:fs";
import path from "node:path";

export const SUBTARGETS = ["plugin", "cli", "utils", "scripts"] as const;

export function resolveBin(name: string): string {
  const binName = process.platform === "win32" ? `${name}.cmd` : name;
  const localBin = path.join(process.cwd(), "node_modules", ".bin", binName);
  if (existsSync(localBin)) {
    return localBin;
  }
  return Bun.which(name) ?? binName;
}

export function runSync(cmd: string[], cwd?: string): number {
  const result = Bun.spawnSync(cmd, {
    cwd,
    stdio: ["inherit", "inherit", "inherit"],
  });
  return result.exitCode ?? 1;
}
