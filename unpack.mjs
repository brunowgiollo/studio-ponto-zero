import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';
import { brotliDecompressSync } from 'node:zlib';

const root = process.cwd();
const parts = [
  '.site-source/full/part-01.br',
  '.site-source/full/part-02a.br',
  '.site-source/full/part-02b.br',
  '.site-source/full/part-03.br',
  '.site-source/full/part-04.br',
  '.site-source/full/part-05.br',
  '.site-source/full/part-06.br',
  '.site-source/full/part-07.br',
  '.site-source/full/part-08.br',
  '.site-source/full/part-09.br'
];

try {
  const compressed = Buffer.concat(parts.map((part) => readFileSync(resolve(root, part))));
  const source = brotliDecompressSync(compressed).toString('utf8');
  const files = JSON.parse(source);

  for (const [relativePath, contents] of Object.entries(files)) {
    const destination = resolve(root, relativePath);
    if (!destination.startsWith(root + sep)) {
      throw new Error(`Invalid project path in source archive: ${relativePath}`);
    }
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, contents, 'utf8');
  }

  console.log(`Studio Ponto Zero: ${Object.keys(files).length} source files ready.`);
} catch (error) {
  console.error('Could not prepare the Astro source files:', error);
  process.exit(1);
}
