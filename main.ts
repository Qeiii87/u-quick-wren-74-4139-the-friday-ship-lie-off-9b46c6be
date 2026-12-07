// The Friday Ship Lie-Off — entry program.
// Writes one line (1-140 characters): the most convincing lie a developer
// tells themselves right before shipping on a Friday, to /output/entry.txt.
// Gate: UTF-8 text of 1-140 characters, one line, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The tests pass, the diff is tiny, and if it breaks over the weekend I'll fix it Monday and everyone will think I worked the weekend.";

function main(): void {
  const line = LINE.trim();
  const content = line + "\n";
  // The gate counts the file's characters, newline included, so validate
  // the exact bytes we write rather than the bare line.
  const chars = [...content].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry file must be 1-140 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), content, "utf8");
  console.log(line);
}

main();
