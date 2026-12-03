/** Local measurements, not performance thresholds. Uses an isolated browser database. */
import { chromium, expect } from '@playwright/test';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import ts from 'typescript';

const output = process.argv[2] || '.runtime/editing-profile.json';
const storageRef = process.argv[3];
if (storageRef && !/^[a-f\d]{7,40}$/.test(storageRef)) throw Error('Usar un hash de Git local');
if (!/^\.runtime\/[\w.-]+\.json$/.test(output)) throw Error('Usar una salida JSON en .runtime/');
const fixture = await readFile('tests/estudios/test1-corregido.json', 'utf8');
const sources = [
  'src/editor/history.ts',
  'src/app/useStudio.ts',
  'src/app/reconcile-project.ts',
  'src/persistence/storage.ts',
  'src/persistence/schema.ts',
  'tests/estudios/test1-corregido.json',
  'scripts/profile-editing.mjs',
];
const hashes = Object.fromEntries(
  await Promise.all(
    sources.map(async (file) => [
      file,
      createHash('sha256')
        .update(await readFile(file))
        .digest('hex'),
    ]),
  ),
);
// Optional comparison of only autosave's historical implementation, in this
// isolated browser. No checkout, server restart or changes to the LAN app.
let historicalAutosave;
const autosaveFunction = /export async function autosave\(project\) \{[\s\S]*?\n\}/;
if (storageRef) {
  const source = execFileSync('git', ['show', `${storageRef}:src/persistence/storage.ts`], {
    encoding: 'utf8',
  });
  historicalAutosave = ts
    .transpileModule(source, {
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
    })
    .outputText.match(autosaveFunction)?.[0];
  if (!historicalAutosave) throw Error('No se pudo aislar autosave del historial');
  hashes['src/persistence/storage.ts'] = createHash('sha256').update(source).digest('hex');
}
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addInitScript(() =>
    localStorage.setItem(
      'pattern.experience.v1',
      JSON.stringify({
        language: 'es',
        theme: 'light',
        uiMode: 'advanced',
      }),
    ),
  );
  if (historicalAutosave)
    await context.route(/\/src\/persistence\/storage\.ts(?:\?|$)/, async (route) => {
      const response = await route.fetch(),
        body = await response.text();
      if (!autosaveFunction.test(body)) throw Error('El módulo servido cambió de formato');
      await route.fulfill({
        response,
        body: body.replace(autosaveFunction, () => historicalAutosave),
      });
    });
  const page = await context.newPage();
  await page.goto(process.env.BENCH_URL || 'http://127.0.0.1:4173');
  await expect(page.locator('.save-indicator')).toHaveText('Guardado local');
  const stages = await page.evaluate(async (fixture) => {
    const { newProject, geometry, node } = await import('/src/app/model.ts');
    const { History } = await import('/src/editor/history.ts');
    const { reconcileProjectChange } = await import('/src/app/reconcile-project.ts');
    const { parseProject, serialize } = await import('/src/persistence/schema.ts');
    const { autosave, recover } = await import('/src/persistence/storage.ts');
    const summary = (values) => {
      values.sort((a, b) => a - b);
      return {
        samples: values.length,
        medianMs: values[Math.floor(values.length / 2)],
        p95Ms: values[Math.min(values.length - 1, Math.floor(values.length * 0.95))],
      };
    };
    const make = (count) => {
      const p = newProject();
      p.preferences.snap = p.preferences.snapNodes = p.preferences.grid = false;
      p.preferences.structureVisible = p.preferences.guides = false;
      p.patterns[0].sourceGeometry = Array.from({ length: count }, (_, i) => {
        const x = -24 + (i % 10) * 5,
          y = -24 + Math.floor(i / 10) * 5;
        return geometry('path', [node(x, y), node(x + 3, y)]);
      });
      return p;
    };
    const reports = [];
    for (const [name, p] of [
      ['feedback-test1-corregido', parseProject(fixture)],
      ['100-fuentes', make(100)],
      ['1000-fuentes', make(1000)],
    ]) {
      const samples = Object.fromEntries(
        ['clone', 'reconcile', 'historyCommit', 'serialize', 'validate', 'autosave'].map((key) => [
          key,
          [],
        ]),
      );
      const text = serialize(p);
      for (let i = 0; i < 19; i++) {
        const timed = (key, fn) => {
          const start = performance.now(),
            result = fn();
          if (i >= 3) samples[key].push(performance.now() - start);
          return result;
        };
        const next = timed('clone', () => structuredClone(p));
        next.metadata.updatedAt = `2026-12-03T21:00:${String(i).padStart(2, '0')}.000Z`;
        timed('reconcile', () => reconcileProjectChange(p, next, []));
        const history = new History(p);
        timed('historyCommit', () => history.commit(next));
        timed('serialize', () => serialize(next));
        timed('validate', () => parseProject(text));
        const start = performance.now();
        await autosave(next);
        if (i >= 3) samples.autosave.push(performance.now() - start);
      }
      let serializations = 0;
      const original = JSON.stringify;
      JSON.stringify = function (value, replacer, space) {
        if (value?.metadata?.id === p.metadata.id && space === 2) serializations++;
        return original.call(JSON, value, replacer, space);
      };
      try {
        await autosave(p);
      } finally {
        JSON.stringify = original;
      }
      const recovered = await recover();
      if (JSON.stringify(recovered) !== JSON.stringify(parseProject(text)))
        throw Error(`${name}: la recuperación cambió el documento`);
      reports.push({
        name,
        bytes: new TextEncoder().encode(text).length,
        sourceObjects: p.patterns.reduce((n, pat) => n + pat.sourceGeometry.length, 0),
        autosaveSerializations: serializations,
        stages: Object.fromEntries(Object.entries(samples).map(([k, v]) => [k, summary(v)])),
      });
    }
    return { reports, gestureProject: make(100) };
  }, fixture);
  const p = stages.gestureProject;
  await page.locator('input[accept=".json,application/json"]').setInputFiles({
    name: 'perfil.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(p)),
  });
  await expect
    .poll(() =>
      page.evaluate(
        async () => (await (await import('/src/persistence/storage.ts')).recover())?.metadata.id,
      ),
    )
    .toBe(p.metadata.id);
  await page.getByRole('button', { name: 'Editar nodos', exact: true }).click();
  const middle = await page.locator('.studio-canvas').evaluate((el) => {
    const point = new DOMPoint(-22.5, -24).matrixTransform(el.getScreenCTM());
    return { x: point.x, y: point.y };
  });
  await page.mouse.click(middle.x, middle.y);
  await expect(page.getByLabel('Nodo 1', { exact: true })).toBeVisible();
  await page.evaluate(async () => {
    const { History } = await import('/src/editor/history.ts');
    const commit = History.prototype.commit;
    window.editingMeasurement = { commits: 0, commitMs: 0 };
    History.prototype.commit = function (next) {
      const start = performance.now();
      try {
        return commit.call(this, next);
      } finally {
        window.editingMeasurement.commits++;
        window.editingMeasurement.commitMs += performance.now() - start;
      }
    };
  });
  const client = await context.newCDPSession(page);
  await client.send('Profiler.enable');
  await client.send('Profiler.setSamplingInterval', { interval: 500 });
  await client.send('Profiler.start');
  const rect = await page.getByLabel('Nodo 1', { exact: true }).boundingBox();
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
  await page.mouse.down();
  const frames = [];
  for (let i = 1; i <= 25; i++) {
    const start = performance.now();
    await page.mouse.move(rect.x + rect.width / 2 + i * 0.4, rect.y + rect.height / 2 + i * 0.2);
    await page.evaluate(() => new Promise(requestAnimationFrame));
    frames.push(performance.now() - start);
  }
  await page.mouse.up();
  const { profile } = await client.send('Profiler.stop');
  const gesture = await page.evaluate(() => window.editingMeasurement);
  if (gesture.commits !== 1)
    throw Error(`Se esperaban 1 commit por arrastre, hubo ${gesture.commits}`);
  await expect(page.locator('.save-indicator')).toHaveText('Guardado local');
  const recovered = () =>
    page.evaluate(
      async () =>
        (await (await import('/src/persistence/storage.ts')).recover()).patterns[0].sourceGeometry,
    );
  const changed = await recovered();
  if (changed[0].nodes[0].x === p.patterns[0].sourceGeometry[0].nodes[0].x)
    throw Error('El arrastre no modificó la fuente');
  await page.getByRole('button', { name: 'Deshacer', exact: true }).click();
  await expect.poll(recovered).toEqual(p.patterns[0].sourceGeometry);
  await page.getByRole('button', { name: 'Rehacer', exact: true }).click();
  await expect.poll(recovered).toEqual(changed);
  await page.reload();
  await expect.poll(recovered).toEqual(changed);
  frames.sort((a, b) => a - b);
  const report = {
    date: new Date().toISOString(),
    head: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
    storageRef: storageRef || 'working-tree',
    sources: hashes,
    browser: browser.version(),
    environment:
      'Chromium headless local, 1440×900, Vite dev; tiempos orientativos, sin umbral universal',
    stages: stages.reports,
    gesture: {
      ...gesture,
      moves: frames.length,
      medianRoundtripFrameMs: frames[Math.floor(frames.length / 2)],
      p95RoundtripFrameMs: frames[Math.floor(frames.length * 0.95)],
      undoRedoReload: true,
    },
  };
  await mkdir('.runtime', { recursive: true });
  await writeFile(output, JSON.stringify(report, null, 2) + '\n');
  await writeFile(output.replace(/\.json$/, '.cpuprofile'), JSON.stringify(profile));
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
