import { readFileSync } from "node:fs";
const input = readFileSync(process.argv[2], "utf8");
if (input.length > 0) {
  const lines = input.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  lines.reverse();
  process.stdout.write(lines.join("\n") + "\n");
}
