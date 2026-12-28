/** Refresh the presentation snapshot without starting another LAN service. */
import { createServer } from 'vite';
import { writeFile } from 'node:fs/promises';
const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: { ignored: ['**/.runtime/**'] } },
});
try {
  const { curatedCatalog } = await server.ssrLoadModule('/src/examples/curated.ts');
  const entries = curatedCatalog.map(
    ({ create: _create, thumbnail: _thumbnail, ...metadata }) => metadata,
  );
  await writeFile('src/examples/catalog-metadata.json', JSON.stringify(entries, null, 2) + '\n');
  console.log(
    `Metadatos de ${entries.length} estudios actualizados; no se generan geometrías en la UI.`,
  );
} finally {
  await server.close();
}
