import { mkdirSync, writeFileSync } from "node:fs";

// Funniest One-Line Programmer Horoscope — entry for
// u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
const LINE =
  "This week you will tell standup you have no blockers while blocked on everything, and the stars will nod along like they believe you.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only white space. Refuse to write anything outside it.
if ([...LINE].length < 1 || [...LINE].length > 159 || LINE.trim().length === 0) {
  throw new Error(
    `horoscope line is ${[...LINE].length} characters; gate requires 1-159`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
