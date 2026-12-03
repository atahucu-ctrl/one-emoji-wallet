import fs from 'node:fs';
import path from 'node:path';
const dir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output';
const out = path.join(dir, 'entry.txt');
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, "💸");
