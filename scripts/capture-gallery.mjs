/** Render the current catalog through the real scene/export/worker pipelines. */
import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:4173');
  await expect(page.locator('.save-indicator')).toContainText(/Guardado local|Saved locally/);
  await mkdir('public/examples', { recursive: true });
  await mkdir('docs/examples', { recursive: true });
  const proof = process.argv.includes('--proof');
  const sheet = proof || process.argv.includes('--sheet');
  const studies = process.argv.includes('--escher');
  const ids = studies
    ? await page.evaluate(async () =>
        (await import('/src/examples/metadata.ts')).escherCards.map((e) => e.id),
      )
    : await page.evaluate(
        async ({ sheet, proof }) =>
          (await import('/src/examples/catalog.ts')).exampleCatalog
            .filter((e) => !sheet || (e.category === 'Encastres') === proof)
            .map((e) => e.id),
        { sheet, proof },
      );
  const only = process.env.CAPTURE_ONLY ? new Set(process.env.CAPTURE_ONLY.split(',')) : null;

  const prints = [];
  for (const [index, id] of (proof ? ids.concat(ids) : ids).entries()) {
    if (only && !only.has(id)) continue;
    const result = await page.evaluate(
      async ({ id, bare }) => {
        const { loadExample } = await import('/src/examples/load.ts'),
          { serialize } = await import('/src/persistence/schema.ts'),
          { deriveVisualizationInWorker } = await import('/src/visualization/worker-client.ts'),
          { prepareExport } = await import('/src/export/svg.ts'),
          { resolvePattern } = await import('/src/symmetry/config.ts'),
          { buildScene } = await import('/src/patterns/engine.ts'),
          { generatedBounds } = await import('/src/composition/generated.ts');
        const p = await loadExample(id),
          pat = p.patterns[0];
        if (bare) pat.sourceGeometry = pat.sourceGeometry.filter((g) => g.kind === 'path');
        let svg, report;
        if (p.visualization?.kind === 'sphere') {
          const { geodesicFaces } = await import('/src/sphere/geometry.ts'),
            { drawSphere } = await import('/src/sphere/render.ts'),
            settings = p.visualization.settings,
            faces = geodesicFaces(settings.solid, settings.level),
            canvas = document.createElement('canvas');
          canvas.width = canvas.height = 640;
          drawSphere(canvas.getContext('2d'), {
            faces,
            settings,
            width: 640,
            height: 640,
            texture: null,
          });
          const data = canvas.toDataURL('image/png');
          svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640"><image href="${data}" width="640" height="640"/></svg>`;
          report = `sphere:${faces.length}`;
        } else if (p.visualization?.active) {
          const output = await deriveVisualizationInWorker(p, p.visualization);
          svg = output.svg;
          report = output.disk.report.resources;
        } else {
          const effective = resolvePattern(pat, p),
            scene = buildScene(effective, { x: -150, y: -150, width: 300, height: 300 });
          let bounds;
          if (scene.generated.finite) {
            const b = generatedBounds(scene.generated),
              pad = Math.max(b.width, b.height) * 0.05;
            bounds = {
              x: b.x - pad,
              y: b.y - pad,
              width: b.width + pad * 2,
              height: b.height + pad * 2,
            };
          }
          const width = bounds
              ? 2 * Math.max(Math.abs(bounds.x), Math.abs(bounds.x + bounds.width))
              : pat.tiling
                ? pat.tiling.width * 2.6
                : 180,
            height = bounds
              ? 2 * Math.max(Math.abs(bounds.y), Math.abs(bounds.y + bounds.height))
              : width;
          svg = prepareExport(p, {
            target: p.applications.length ? 'application' : 'view',
            applicationId: p.applications[0]?.id,
            format: 'svg',
            representation: 'editable',
            width,
            height,
            dpi: 96,
            background: p.preferences.background,
            transparent: bare,
            quality: 0.95,
            tolerance: 0.02,
            outlineStrokes: false,
            patternId: pat.id,
          }).svg;
          if (bounds && !p.applications.length) {
            const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
            doc.documentElement.setAttribute(
              'viewBox',
              `${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}`,
            );
            svg = new XMLSerializer().serializeToString(doc);
          }
        }
        const image = new Image(),
          url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
        image.src = url;
        try {
          await image.decode();
        } finally {
          URL.revokeObjectURL(url);
        }
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 640;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = p.preferences.background;
        ctx.fillRect(0, 0, 640, 640);
        const factor = 640 / Math.max(image.width, image.height),
          w = image.width * factor,
          h = image.height * factor;
        ctx.drawImage(image, (640 - w) / 2, (640 - h) / 2, w, h);
        return {
          svg,
          title: p.metadata.name + (bare ? ' · Siluetas' : ''),
          json: serialize(p),
          png: canvas.toDataURL('image/png').split(',')[1],
          report,
        };
      },
      { id, bare: index >= ids.length },
    );
    if (sheet) {
      prints.push(result);
      continue;
    }
    await writeFile(`public/examples/${id}.png`, Buffer.from(result.png, 'base64'));
    if (!studies) await writeFile(`docs/examples/${id}.pattern.json`, result.json + '\n');
    console.log(JSON.stringify({ id, report: result.report ?? 'scene' }));
  }
  if (sheet) {
    // Embed the actual exported paths, isolating each print's local fragment IDs.
    const svg = await page.evaluate(
      ({ items, columns }) => {
        const ns = 'http://www.w3.org/2000/svg',
          width = 320 * columns + 20,
          height = 20 + 354 * Math.ceil(items.length / columns);
        const doc = document.implementation.createDocument(ns, 'svg');
        const root = doc.documentElement;
        root.setAttribute('viewBox', `0 0 ${width} ${height}`);
        const background = doc.createElementNS(ns, 'rect');
        background.setAttribute('width', '100%');
        background.setAttribute('height', '100%');
        background.setAttribute('fill', '#f9f6ed');
        root.append(background);
        items.forEach(({ svg, title }, index) => {
          const x = 20 + 320 * (index % columns),
            y = 20 + 354 * Math.floor(index / columns);
          const art = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement;
          if (art.localName !== 'svg') throw Error(title);
          art.querySelectorAll('metadata, title').forEach((node) => node.remove());
          art.querySelectorAll('[id]').forEach((node) => {
            node.id = 'p' + index + '-' + node.id;
          });
          for (const node of art.querySelectorAll('use')) {
            for (const attr of node.attributes)
              if (attr.localName === 'href' && attr.value.startsWith('#')) {
                attr.value = '#p' + index + '-' + attr.value.slice(1);
              }
          }
          for (const [key, value] of Object.entries({
            x,
            y,
            width: 300,
            height: 300,
            overflow: 'hidden',
          }))
            art.setAttribute(key, String(value));
          const label = doc.createElementNS(ns, 'text');
          label.textContent = title;
          label.setAttribute('x', String(x + 150));
          label.setAttribute('y', String(y + 327));
          label.setAttribute('text-anchor', 'middle');
          label.setAttribute('font-family', 'Georgia,serif');
          label.setAttribute('font-size', '19');
          label.setAttribute('fill', '#1c322c');
          root.append(art, label);
        });
        return new XMLSerializer().serializeToString(doc);
      },
      { items: prints.map(({ svg, title }) => ({ svg, title })), columns: proof ? 3 : 5 },
    );
    await writeFile(
      studies
        ? 'docs/images/escher.svg'
        : proof
          ? 'docs/images/encastres.svg'
          : 'docs/images/estampas.svg',
      svg + '\n',
    );
  }
} finally {
  await browser.close();
}
