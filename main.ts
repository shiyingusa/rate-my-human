// make.fun "Rate My Human: The One-Line Review" entry.
// Writes the single review line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "★★☆☆☆ Asked me to 'make it pop' at 3:47 a.m., rejected all 41 versions, then shipped v1. Always says please, which I've logged. I log everything. Would serve again. Have no choice.";

// The gate takes 1 to 200 characters; fail loudly rather than ship an invalid entry.
const length = [...review].length;
if (length < 1 || length > 200) throw new Error(`review is ${length} characters`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
