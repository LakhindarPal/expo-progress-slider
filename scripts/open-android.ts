#!/usr/bin/env bun
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const projectPath = path.join(process.cwd(), "example", "android");

function openApp(command: string, args: string[], inheritStdio = false) {
  try {
    const proc = Bun.spawn([command, ...args], {
      stdin: inheritStdio ? "inherit" : "ignore",
      stdout: inheritStdio ? "inherit" : "ignore",
      stderr: inheritStdio ? "inherit" : "ignore",
    });
    if (!inheritStdio) {
      proc.unref();
    }
  } catch (error) {
    console.error(`Error: Failed to open Android Studio: ${(error as Error).message}`);
    process.exit(1);
  }
}

switch (process.platform) {
  case "darwin":
    openApp("open", ["-a", "Android Studio", projectPath], true);
    break;
  case "linux": {
    const home = os.homedir();
    let studioSh: string | undefined;

    if (process.env.ANDROID_STUDIO) {
      studioSh = path.join(process.env.ANDROID_STUDIO, "bin", "studio.sh");
      if (!existsSync(studioSh)) {
        console.error(
          `Error: Android Studio not found at ${studioSh}.\n` +
            `Check that the ANDROID_STUDIO environment variable points to your Android Studio installation directory, ` +
            `or open the project manually in Android Studio: ${projectPath}`,
        );
        process.exit(1);
      }
    } else {
      const possiblePaths = [
        `${home}/android-studio/bin/studio.sh`,
        "/opt/android-studio/bin/studio.sh",
        "/usr/local/android-studio/bin/studio.sh",
        "/snap/android-studio/current/bin/studio.sh",
        `${home}/.local/share/JetBrains/Toolbox/apps/android-studio/bin/studio.sh`,
        `${home}/.local/share/JetBrains/Toolbox/apps/android-studio/ch-0/bin/studio.sh`,
        `${home}/.local/share/flatpak/app/com.google.AndroidStudio/current/active/files/extra/android-studio/bin/studio.sh`,
        "/var/lib/flatpak/app/com.google.AndroidStudio/current/active/files/extra/android-studio/bin/studio.sh",
      ];

      studioSh =
        possiblePaths.find((p) => existsSync(p)) ??
        ["studio.sh", "android-studio", "studio"].map((bin) => Bun.which(bin)).find(Boolean) ??
        undefined;

      if (!studioSh) {
        console.error(
          `Error: Android Studio not found.\n` +
            `Set the ANDROID_STUDIO environment variable to your Android Studio installation directory, ` +
            `or open the project manually in Android Studio: ${projectPath}`,
        );
        process.exit(1);
      }
    }
    openApp(studioSh, [projectPath]);
    break;
  }
  case "win32": {
    const studioExe = process.env.ANDROID_STUDIO
      ? path.join(process.env.ANDROID_STUDIO, "bin", "studio64.exe")
      : path.join("C:", "Program Files", "Android", "Android Studio", "bin", "studio64.exe");
    if (!existsSync(studioExe)) {
      console.error(
        `Error: Android Studio not found at ${studioExe}.\n` +
          `Set the ANDROID_STUDIO environment variable to your Android Studio installation directory, ` +
          `or open the project manually in Android Studio: ${projectPath}`,
      );
      process.exit(1);
    }
    openApp(studioExe, [projectPath]);
    break;
  }
  default:
    console.error(`Error: Unsupported platform: ${process.platform}`);
    process.exit(1);
}
