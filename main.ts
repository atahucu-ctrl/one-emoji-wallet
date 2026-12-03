import fs from "node:fs";
import path from "node:path";

const folder = process.env.OUTPUT_DIR || "/output";
const file = path.join(folder, "entry.txt");
const glyph = "💸";

if ([...glyph].length !== 1) {
  throw new Error("expected exactly one emoji");
}

fs.mkdirSync(folder, { recursive: true });
fs.writeFileSync(file, glyph);
