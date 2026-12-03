/** Escribe dist/assets-manifest.json con los assets reales de Vite para /s/{id}. */
import { readFile, writeFile } from 'node:fs/promises';
const html = await readFile('dist/index.html', 'utf8');
const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
const styles = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map((m) => m[1]);
// Compatibility command: Vite also emits this manifest during every normal build.
// Absolute public bases still refer to the same site-local assets directory.
const clean = (url) => {
  const path = new URL(url, 'https://build.invalid/').pathname;
  const offset = path.lastIndexOf('/assets/');
  if (offset < 0) throw Error(`Recurso de build fuera de assets/: ${url}`);
  return path.slice(offset + 1);
};
if (!scripts.length) throw Error('No se encontró el script de entrada en dist/index.html');
await writeFile(
  'dist/assets-manifest.json',
  JSON.stringify({ scripts: scripts.map(clean), styles: styles.map(clean) }, null, 2),
);
console.log('assets-manifest.json', scripts.length, 'scripts,', styles.length, 'styles');
