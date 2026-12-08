import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [dayArg, inputArg = "input"] = process.argv.slice(2);

if (!dayArg) {
  console.error("Usage: pnpm day <day> [example]");
  process.exit(1);
}

const day = String(dayArg).padStart(2, "0");
const dir = resolve("days", day);
const inputFile = inputArg.endsWith(".txt") ? inputArg : `${inputArg}.txt`;

const input = readFileSync(resolve(dir, inputFile), "utf8").trimEnd();
const { part1, part2 } = await import(pathToFileURL(resolve(dir, "index.js")).href);

for (const [name, fn] of [
  ["Part 1", part1],
  ["Part 2", part2],
]) {
  if (typeof fn !== "function") continue;
  const start = performance.now();
  const result = await fn(input);
  const ms = (performance.now() - start).toFixed(2);
  console.log(`${name}: ${result} (${ms} ms)`);
}
