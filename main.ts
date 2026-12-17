import { createReadStream, createWriteStream, readdirSync, existsSync, readFileSync } from 'fs';
import { join, basename } from 'path';
import { createInterface } from 'readline';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

if (!existsSync(inputDir)) process.exit(0);

const file = readdirSync(inputDir).find(f => f.endsWith('.in'));
if (!file) process.exit(0);

const outPath = join(outputDir, basename(file, '.in') + '.out');
const seen = new Set();
let header = true;

const out = createWriteStream(outPath);
for await (const line of createInterface({ input: createReadStream(join(inputDir, file)) })) {
  if (!line) continue;
  if (header) { out.write(line + '\n'); header = false; continue; }
  if (!seen.has(line)) { seen.add(line); out.write(line + '\n'); }
}
out.end();

const entryTxt = join(outputDir, 'entry.txt');
const source = readFileSync(__filename, 'utf8');
createWriteStream(entryTxt).end(source);