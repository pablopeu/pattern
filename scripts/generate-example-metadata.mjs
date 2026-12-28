/** Refresh the presentation snapshot without starting another LAN service. */
import { createServer } from 'vite';
import { readdir, readFile, writeFile } from 'node:fs/promises';
const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: { ignored: ['**/.runtime/**'] } },
});
try {
  const { curatedCatalog } = await server.ssrLoadModule('/src/examples/curated.ts');
  const entries = curatedCatalog.map(
    ({ create: _create, thumbnail: _thumbnail, ...metadata }) => metadata,
  );
  await writeFile('src/examples/catalog-metadata.json', JSON.stringify(entries, null, 2) + '\n');
  const studies = [];
  for (const file of await readdir('docs/examples')) {
    if (!/^escher-[a-z]+\.pattern\.json$/.test(file)) continue;
    const { metadata, patterns, preferences } = JSON.parse(
      await readFile('docs/examples/' + file, 'utf8'),
    );
    studies.push({
      ...metadata.example,
      title: metadata.name,
      featured: true,
      paper: patterns[0].symmetry.family === 'none' ? preferences.background : undefined,
    });
  }
  const rank = (item) =>
    Number(item.description.split(' · ')[1]) * 3 +
    ['izquierda', 'centro', 'derecha'].indexOf(item.description.split(' · ')[2]);
  studies.sort((a, b) => rank(a) - rank(b));
  await writeFile('src/examples/escher-metadata.json', JSON.stringify(studies, null, 2) + '\n');
  console.log('Estudios de M. C. Escher:', studies.length);
  console.log(
    `Metadatos de ${entries.length} estudios actualizados; no se generan geometrías en la UI.`,
  );
} finally {
  await server.close();
}
