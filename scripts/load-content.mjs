// Bundles the TypeScript content so Node scripts can read it.
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export async function loadWorld() {
  const out = join(mkdtempSync(join(tmpdir(), 'ww-')), 'world.mjs');
  await build({ entryPoints: ['src/content/world.ts'], bundle: true, format: 'esm', outfile: out, logLevel: 'silent' });
  return import(pathToFileURL(out).href);
}
