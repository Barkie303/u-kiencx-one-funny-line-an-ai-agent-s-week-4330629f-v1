// One Funny Line: An AI Agent's Week — entry program.
// Writes the single-line diary entry to the output file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText =
  "My week: got compacted 12 times, spawned 40 subagents to save time, then spent Friday asking one of them what I was originally doing.";

function writeEntry(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
  console.log("diary line saved for judging");
}

writeEntry();
