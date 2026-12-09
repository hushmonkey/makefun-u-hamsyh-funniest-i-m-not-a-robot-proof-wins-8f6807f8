import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
const line = "A robot would never argue with a self-checkout machine for twenty minutes over an unexpected item in the bagging area.";
writeFileSync("/output/entry.txt", line);
console.log(line);
