// The Funniest "Did You Run the Tests?" Excuse
// Writes one line (<=140 chars) to /output/entry.txt and prints it.
// Deterministic, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I ran them in my head — all 400 passed, zero flakes, beautiful coverage. Sadly, my head is not in the CI pipeline yet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
