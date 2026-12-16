// The 3 A.M. Outage Status Page: One Calm Line — make.fun entry.
// Writes one status line (at most 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "We're down, we're awake, and the coffee is stronger than the outage. Your data is safe; updates every 15 minutes, dignity permitting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
