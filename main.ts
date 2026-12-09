// Describe Your Cat in One Line — entry program.
//
// Writes exactly one line (<= 200 characters) describing the cat to
// /output/entry.txt. The line carries one exact, observed detail —
// a 4 a.m. ritual, a stolen chair, a specific crime — so no other
// cat could wear it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My orange tabby Mochi clocks in at 4 a.m., kneads my ribs like dough until the kibble bowl is full, then sleeps on my laptop like the shift is done.";

function main(): void {
  // The gate: UTF-8 text of 1 to 200 characters, not only whitespace,
  // a single line — no paragraphs, no lists, no thread.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`line is ${LINE.length} characters, must be 1-200`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
}

main();
