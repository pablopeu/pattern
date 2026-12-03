/** Real cold first openings against a compiled site, with deterministic byte
 * counts and observational timings. --baseline measures the previous build.
 */
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { chromium, expect } from '@playwright/test';
import { staticServer } from './qa/static.mjs';

const directory = resolve(process.argv[2] ?? 'dist'),
  prefix = process.argv[3] ?? '/pattern/';
const output = process.argv[4] ?? '.runtime/loading-check.json';
const baseline = process.argv.includes('--baseline');
const html = await readFile(resolve(directory, 'index.html'), 'utf8');
const initial = [...html.matchAll(/(?:src|href)="([^"]+\.js)"/g)].map((m) => m[1]);
const assets = await Promise.all(
  initial.map(async (url) => {
    const name = url.slice(url.lastIndexOf('/assets/') + 1);
    const bytes = await readFile(resolve(directory, name));
    return { name, bytes: bytes.length, gzip: gzipSync(bytes).length };
  }),
);
const scenarios = [
  [
    'ExampleGallery',
    'Galería de ejemplos',
    async (page) => {
      await page.locator('.main-menu summary').click();
      await page.getByRole('button', { name: 'Galería de ejemplos', exact: true }).click();
      await expect(page.getByLabel('Buscar ejemplos')).toBeVisible();
    },
  ],
  [
    'ReferencesDialog',
    'Repositorios y referencias',
    (page) => page.getByRole('button', { name: 'Referencias', exact: true }).click(),
  ],
  [
    'IsohedralGallery',
    'Catálogo isoédrico',
    async (page) => {
      await page.keyboard.press('Control+k');
      await page.getByRole('combobox', { name: 'Buscar acción' }).fill('catálogo isoédrico');
      await page
        .getByRole('option', { name: 'Explorar catálogo isoédrico IH1–IH93', exact: true })
        .click();
      await expect(page.getByLabel('Buscar tipo IH')).toBeVisible();
    },
  ],
  [
    'ExportDialog',
    'Exportar patrón',
    (page) => page.getByRole('button', { name: 'Exportar', exact: true }).click(),
  ],
  [
    'ShareDialog',
    'Compartir creación',
    (page) => page.getByRole('button', { name: 'Compartir', exact: true }).click(),
  ],
  [
    'DiskDialog',
    'Visualización de Poincaré',
    async (page) => {
      await page.getByRole('button', { name: 'Visualizar patrón', exact: true }).click();
      await expect(page.getByLabel('Modalidad', { exact: true })).toBeVisible();
    },
  ],
  [
    'SphereDialog',
    'Visualización esférica',
    async (page) => {
      await page.getByRole('button', { name: 'Visualizar patrón', exact: true }).click();
      await page.getByLabel('Modalidad', { exact: true }).selectOption('sphere');
      await expect(page.getByLabel('Esfera derivada de la fuente plana')).toBeVisible();
    },
  ],
  [
    'AnimationDialog',
    'Animación',
    (page) => page.getByRole('button', { name: 'Animar', exact: true }).click(),
  ],
];
const server = await staticServer(directory, prefix);
let browser;
const measurements = [];
try {
  browser = await chromium.launch();
  for (const [feature, label, open] of scenarios) {
    const context = await browser.newContext({ locale: 'es-AR' });
    try {
      await context.addInitScript(() =>
        localStorage.setItem(
          'pattern.experience.v1',
          JSON.stringify({ language: 'es', theme: 'light', uiMode: 'advanced' }),
        ),
      );
      const page = await context.newPage(),
        requests = [],
        errors = [];
      page.on('request', (r) => {
        if (new URL(r.url()).pathname.endsWith('.js')) requests.push(new URL(r.url()).pathname);
      });
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
      });
      await page.goto(server.url);
      await expect(page.locator('.save-indicator')).toHaveText(/Guardado local/);
      const bootRequests = requests.slice();
      if (!baseline)
        assert(
          !bootRequests.some((p) => /(?:Dialog|Gallery|curated|archive)-/.test(p)),
          'El inicio no descarga las funciones opcionales',
        );
      const start = performance.now();
      await open(page);
      await expect(page.getByRole('dialog', { name: label, exact: true })).toBeVisible();
      const firstOpenMs = performance.now() - start;
      if (!baseline) {
        assert(
          requests.some((p) => p.includes(`/${feature}-`)),
          `La primera apertura carga ${feature}`,
        );
        if (feature === 'ExampleGallery')
          assert(
            !requests.some((p) => /\/(curated|archive)-/.test(p)),
            'La galería no descarga constructores',
          );
      }
      assert.deepEqual(errors, []);
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toHaveCount(0);
      await expect(page.locator('.studio-canvas')).toBeVisible();
      measurements.push({
        feature,
        firstOpenMs: Math.round(firstOpenMs),
        initialRequests: bootRequests.length,
        additionalScripts: requests.length - bootRequests.length,
      });
      console.log(`  ok · primera apertura ${feature}: ${Math.round(firstOpenMs)}ms`);
    } finally {
      await context.close();
    }
  }
  const result = {
    prefix,
    baseline,
    initialBytes: assets.reduce((n, a) => n + a.bytes, 0),
    initialGzip: assets.reduce((n, a) => n + a.gzip, 0),
    assets,
    measurements,
  };
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, JSON.stringify(result, null, 2) + '\n');
  console.log(
    `Carga inicial: ${result.initialBytes} bytes; gzip local ${result.initialGzip}. TODAS LAS PRUEBAS PASARON`,
  );
} finally {
  await browser?.close();
  await server.close();
}
