import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
const id = inputName.slice(0, -3);
const data = readFileSync(join(inputDir, inputName));
const LF = 0x0a;
const lines = [];
let start = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === LF) { lines.push(data.subarray(start, i)); start = i + 1; }
}
if (start < data.length) { lines.push(data.subarray(start)); }
lines.reverse();
const parts = [];
for (const line of lines) { parts.push(line, Buffer.from([LF])); }
writeFileSync(join(outputDir, id + ".out"), Buffer.concat(parts));
