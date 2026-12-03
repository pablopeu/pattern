/** Open the actual compiled PHP share page, without API or HTML mocks. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { phpServer } from './qa/php-server.mjs';

const directory = process.argv[2] ?? 'dist';
const prefixes = process.argv[3] ? [process.argv[3]] : ['/', '/pattern/', '/nested/studio/'];
// The cutting study has canonical geometry without asynchronously regenerated
// linked Fill, so the full geometry comparison measures transport preservation.
const original = JSON.parse(await readFile('docs/examples/gallery-cutting.pattern.json', 'utf8'));
const document = JSON.stringify(original);
const browser = await chromium.launch({ headless: true });
try {
  for (const prefix of prefixes) {
    const server = await phpServer({ directory, prefix, env: { SHARE_PUBLIC_BASE: '' } });
    try {
      const response = await fetch(server.base + 'api/index.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ protocol: 1, document, title: 'Estudio <seguro>' }),
      });
      assert.equal(response.status, 201);
      const record = await response.json();
      assert.equal(record.link, `${server.base}s/${record.id}`);
      for (const url of [record.link, record.link + '/', `${server.base}s/?id=${record.id}`]) {
        const context = await browser.newContext({ locale: 'es-AR' });
        try {
          const page = await context.newPage();
          const errors = [];
          page.on('pageerror', (e) => errors.push(e.message));
          page.on('console', (m) => {
            if (m.type() === 'error') errors.push(m.text());
          });
          page.on('response', (r) => {
            if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
          });
          await page.goto(url);
          await page
            .getByRole('status', { name: 'Creación compartida abierta' })
            .waitFor({ timeout: 15000 })
            .catch((error) => {
              throw Error(`La página compartida no abrió: ${url}\n${errors.join('\n')}`, {
                cause: error,
              });
            });
          await page.locator('.save-indicator').filter({ hasText: 'Guardado local' }).waitFor();
          const saved = await page.evaluate(
            () =>
              new Promise((ok, no) => {
                const open = indexedDB.open('pattern-studio', 1);
                open.onerror = () => no(open.error);
                open.onsuccess = () => {
                  const db = open.result,
                    tx = db.transaction('projects'),
                    request = tx.objectStore('projects').get('last');
                  request.onsuccess = () => ok(JSON.parse(request.result));
                  request.onerror = () => no(request.error);
                  tx.oncomplete = () => db.close();
                };
              }),
          );
          assert.equal(saved.metadata.name, original.metadata.name);
          assert.notEqual(saved.metadata.id, original.metadata.id);
          assert.deepEqual(saved.patterns[0].sourceGeometry, original.patterns[0].sourceGeometry);
          assert.equal(await page.locator('base').getAttribute('href'), server.base);
          assert.equal(await page.locator('html').getAttribute('data-share-id'), record.id);
          assert.equal(await page.title(), 'Estudio <seguro> · Patterns');
          assert.deepEqual(errors, [], `Sin 404, errores JS ni violaciones CSP: ${url}`);
          console.log(
            `  ok · build + PHP: ${prefix} ${url.endsWith('/') ? 'barra final' : url.includes('?') ? 'query' : 'enlace público'}`,
          );
        } finally {
          await context.close();
        }
      }
    } finally {
      await server.stop();
    }
  }
} finally {
  await browser.close();
}
console.log('Compartición compilada: TODAS LAS PRUEBAS PASARON');
