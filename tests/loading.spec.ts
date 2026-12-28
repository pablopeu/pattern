import { expect, test, type Page } from '@playwright/test';

async function ready(page: Page) {
  await expect(page.locator('.save-indicator')).toHaveText(/Guardado local/);
}
async function model(page: Page) {
  await ready(page);
  return page.evaluate(async () => (await import('/src/persistence/storage.ts')).recover());
}
async function gallery(page: Page) {
  await page.locator('.main-menu summary').click();
  await page.getByRole('button', { name: 'Galería de ejemplos', exact: true }).click();
}
function barrier() {
  let release!: () => void, started!: () => void;
  const waiting = new Promise<void>((resolve) => {
    release = resolve;
  });
  const requested = new Promise<void>((resolve) => {
    started = resolve;
  });
  return { waiting, requested, release, started };
}

test('cerrar una función durante la descarga no la abre tarde ni modifica el estudio', async ({
  page,
}) => {
  const gate = barrier();
  await page.route('**/src/ui/ExampleGallery.tsx*', async (route) => {
    gate.started();
    await gate.waiting;
    await route.continue();
  });
  await page.goto('/');
  const before = await model(page);
  const bounds = await page.locator('.studio-canvas').boundingBox();
  await gallery(page);
  await gate.requested;
  await expect(page.getByRole('dialog', { name: 'Abriendo…', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  gate.release();
  await page.evaluate(async () => {
    await import('/src/ui/ExampleGallery.tsx');
  });
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(await page.locator('.studio-canvas').boundingBox()).toEqual(bounds);
  expect(await model(page)).toEqual(before);
});

test('explorar sólo descarga metadatos; cancelar la selección no carga un estudio después', async ({
  page,
}) => {
  const gate = barrier(),
    requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.route('**/src/examples/curated.ts*', async (route) => {
    gate.started();
    await gate.waiting;
    await route.continue();
  });
  await page.goto('/?collection=archive');
  const before = await model(page);
  await gallery(page);
  const dialog = page.getByRole('dialog', { name: 'Galería de ejemplos', exact: true });
  await dialog.getByLabel('Buscar ejemplos').fill('Plantilla de corte');
  expect(requests.some((url) => /examples\/(curated|archive|reference-assets)\.ts/.test(url))).toBe(
    false,
  );
  await dialog
    .getByRole('button', {
      name: 'Abrir ejemplo Plantilla de corte · Peces vinculados',
      exact: true,
    })
    .click();
  await gate.requested;
  await expect(dialog.getByRole('status')).toHaveText('Abriendo…');
  await page.keyboard.press('Escape');
  gate.release();
  await page.evaluate(async () => {
    await import('/src/examples/curated.ts');
  });
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(await model(page)).toEqual(before);
});

test('un módulo que falla muestra salida útil y conserva acceso al guardado', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route('**/src/ui/ExportDialog.tsx*', (route) => route.abort());
  await page.goto('/');
  const before = await model(page);
  await page.getByRole('button', { name: 'Exportar', exact: true }).click();
  const failed = page.getByRole('dialog', { name: 'No se pudo abrir esta función', exact: true });
  await expect(failed.getByRole('alert')).toHaveText(
    'Guardá el estudio y recargá la página para volver a intentarlo.',
  );
  await failed.getByRole('button', { name: 'Cerrar', exact: true }).click();
  await page.getByRole('button', { name: 'Guardar proyecto', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Guardar proyecto', exact: true })).toBeVisible();
  expect(await model(page)).toEqual(before);
  expect(errors).toEqual([]);
});
