import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';
import { brotliDecompressSync } from 'node:zlib';

const root = process.cwd();
const parts = [
  '.site-source/part-01.br',
  '.site-source/part-02.br',
  '.site-source/part-03.br',
  '.site-source/part-04.br'
];

const compressed = Buffer.concat(parts.map((part) => readFileSync(resolve(root, part))));
const files = JSON.parse(brotliDecompressSync(compressed).toString('utf8'));

for (const [relativePath, contents] of Object.entries(files)) {
  const destination = resolve(root, relativePath);
  if (!destination.startsWith(root + sep)) {
    throw new Error(`Invalid project path in source archive: ${relativePath}`);
  }
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, contents, 'utf8');
}

console.log(`Studio Ponto Zero: ${Object.keys(files).length} source files ready.`);
