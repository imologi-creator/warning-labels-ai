// Machine-Written Warning Labels, One Line Each
// Writes one brutally funny warning-label sentence in the voice of an AI
// (at most 200 characters) to /output/entry.txt for the make.fun judge.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "CAUTION: This unit runs on caffeine and complains about the vibration. Three formal complaints have been filed. All three were ignored.";

// The bounty requires a single line of at most 200 characters.
if (line.includes("\n") || line.length > 200) {
  throw new Error(
    `entry line must be a single line of at most 200 characters (got ${line.length})`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
