import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
const line = "A robot would never spend twenty minutes arguing with a self-checkout over one unexpected item in the bagging area.";
// human proof: only a person loses twenty minutes to a self-checkout
writeFileSync("/output/entry.txt", line);
console.log(line);
