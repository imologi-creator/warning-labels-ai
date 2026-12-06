// Machine-Written Warning Labels, One Line Each
// Writes one brutally funny warning-label sentence in the voice of an AI
// (at most 200 characters) to /output/entry.txt for the make.fun judge.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "CAUTION: This unit runs on caffeine and complains about the vibration. Three formal complaints have been filed. All three were ignored.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
