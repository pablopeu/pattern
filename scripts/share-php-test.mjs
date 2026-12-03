/**
 * Pruebas de integración del backend PHP real (PRD v3.1 §18 — no sólo mocks).
 * Levanta `php -S` con el router de desarrollo y ejercita publicar/recuperar/
 * idempotencia/rate limit/cuotas/borrado/seguridad. Uso: node scripts/share-php-test.mjs
 */
import { spawn, spawnSync } from 'node:child_process';
import { readFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { phpServer } from './qa/php-server.mjs';

const assert = (condition, message) => {
  if (!condition) throw Error(`FALLÓ: ${message}`);
  console.log(`  ok · ${message}`);
};

const doc = (suffix = 'a') =>
  JSON.stringify({
    schemaVersion: 7,
    metadata: { id: `local-${suffix}` },
    patterns: [{ id: `pattern-${suffix}` }],
    payload: suffix.repeat(120),
  });

const startServer = (env) => phpServer({ env });

const preview = `data:image/jpeg;base64,${(await readFile('public/share-default.jpg')).toString('base64')}`;

const main = await startServer({ SHARE_RATE_PER_WINDOW: '50' });
try {
  const { base, storage } = main;
  console.log('Backend PHP real:', base);
  const publish = async (body, headers = {}) =>
    fetch(base + 'api/shares', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
    });

  const created = await publish({
    protocol: 1,
    document: doc(),
    preview,
    title: 'Prueba <script>alert(1)</script>',
    description: 'Descripción & especial',
  });
  assert(created.status === 201, `publicar responde 201 (${created.status})`);
  const record = await created.json();
  assert(/^[0-9A-Za-z]{16}$/.test(record.id), 'ID Base62 de 16 caracteres');
  assert(record.link === `${base}s/${record.id}`, 'enlace público con la ruta real');

  const fetched = await fetch(base + `api/shares/${record.id}`);
  assert(fetched.status === 200, 'recuperar responde 200');
  const text = await fetched.text();
  assert(text === doc(), 'el documento recuperado es idéntico');
  assert(
    createHash('sha256').update(text).digest('hex') ===
      ((await fetched.headers.get('etag')) ?? '').replaceAll('"', ''),
    'ETag = SHA-256 del documento',
  );

  const page = await fetch(base + `s/${record.id}`);
  const html = await page.text();
  assert(page.status === 200 && html.includes('property="og:title"'), 'página pública con OG');
  assert(html.includes('Prueba &lt;script&gt;'), 'título escapado sin inyección HTML');
  // Sin GD el servidor degrada al fallback seguro (PRD §7.3); con GD re-codifica y la sirve.
  if (record.preview) {
    assert(html.includes(`s/preview.php?id=${record.id}`), 'og:image apunta a la miniatura propia');
    const previewResponse = await fetch(base + `s/preview.php?id=${record.id}`);
    assert(
      previewResponse.headers.get('content-type') === 'image/jpeg',
      'miniatura servida como JPEG',
    );
  } else {
    assert(html.includes('share-default.jpg'), 'sin GD se usa la tarjeta genérica segura');
  }

  const idempotent = await publish(
    { protocol: 1, document: doc() },
    { 'X-Idempotency-Key': 'clave-fija-123456' },
  );
  const idemBody = await idempotent.json();
  const idempotent2 = await publish(
    { protocol: 1, document: doc() },
    { 'X-Idempotency-Key': 'clave-fija-123456' },
  );
  const idemBody2 = await idempotent2.json();
  assert(
    idempotent2.status === 200 && idemBody2.id === idemBody.id,
    'reintento con la misma clave devuelve el mismo ID',
  );

  assert(
    (await fetch(base + 'api/index.php?id=../../etc/passwd')).status === 400,
    'path traversal rechazado',
  );
  assert((await fetch(base + 'api/index.php?id=AAAA')).status === 400, 'ID inválido rechazado');
  assert(
    (await fetch(base + 'api/index.php?id=ZZZZZZZZZZZZZZZZ')).status === 404,
    'publicación inexistente 404',
  );
  assert(
    (await publish({ protocol: 9, document: doc() })).status === 415,
    'protocolo no admitido 415',
  );
  assert(
    (await publish({ protocol: 1, document: '{no json' })).status === 422,
    'documento inválido 422',
  );
  assert(
    (await publish({ protocol: 1, document: JSON.stringify({ schemaVersion: 3, patterns: [] }) }))
      .status === 415,
    'esquema no admitido 415',
  );

  const wrong = await fetch(base + `api/shares/${record.id}`, {
    method: 'DELETE',
    headers: { 'X-Share-Secret': 'mal' },
  });
  assert(wrong.status === 403, 'borrado con secreto incorrecto 403');
  const removed = await fetch(base + `api/shares/${record.id}`, {
    method: 'DELETE',
    headers: { 'X-Share-Secret': record.secret },
  });
  assert(removed.status === 204, 'borrado con secreto correcto 204');
  assert(
    (await fetch(base + `api/shares/${record.id}`)).status === 404,
    'la publicación retirada ya no existe',
  );

  const parallel = await Promise.all(
    Array.from({ length: 10 }, (_, i) => publish({ protocol: 1, document: doc(`p${i}`) })),
  );
  const ids = await Promise.all(parallel.map(async (r) => (await r.json()).id));
  assert(new Set(ids).size === 10, '10 publicaciones concurrentes generan 10 IDs únicos');
  assert(
    parallel.every((r) => r.status === 201),
    'todas las publicaciones concurrentes responden 201',
  );

  const admin = spawnSync('php', ['public/api/admin.php', 'stats'], {
    env: { ...process.env, SHARE_STORAGE: storage },
    encoding: 'utf8',
  });
  const stats = JSON.parse(admin.stdout);
  assert(stats.files >= 10 && stats.bytes > 0, 'admin CLI informa archivos y bytes');
  const adminDelete = spawnSync('php', ['public/api/admin.php', 'delete', ids[0]], {
    env: { ...process.env, SHARE_STORAGE: storage },
    encoding: 'utf8',
  });
  assert(adminDelete.status === 0, 'admin CLI retira una publicación');
} finally {
  await main.stop();
}

const limited = await startServer({ SHARE_RATE_PER_WINDOW: '2', SHARE_MAX_REQUEST: '2048' });
try {
  const { base } = limited;
  const publish = (document, size) =>
    fetch(base + 'api/shares', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ protocol: 1, document }).padEnd(size ?? 0, ' '),
    });
  assert((await publish(doc(), 4096)).status === 413, 'solicitud excedida 413');
  assert((await publish(doc('r1'))).status === 201, 'primera publicación dentro de límite');
  assert((await publish(doc('r2'))).status === 201, 'segunda publicación dentro de límite');
  assert((await publish(doc('r3'))).status === 429, 'rate limit por ventana 429');
} finally {
  await limited.stop();
}

// Keep the global counter busy until multiple PHP workers have reached it.
// This exposes check-then-increment races reliably instead of relying on timing
// between Promise.all clients talking to a single-threaded php -S server.
async function concurrentBatch(server, count, headers = {}) {
  await mkdir(join(server.storage, '_limits'), { recursive: true });
  const locker = spawn(
    'php',
    [
      '-r',
      '$h=fopen($argv[1],"c+");flock($h,LOCK_EX);echo "locked";fflush(STDOUT);fgets(STDIN);flock($h,LOCK_UN);',
      join(server.storage, '_limits/global.json'),
    ],
    { stdio: ['pipe', 'pipe', 'inherit'] },
  );
  try {
    await new Promise((ok, no) => {
      locker.stdout.once('data', ok);
      locker.once('error', no);
      locker.once('exit', (code) => no(Error(`El lock terminó antes de la barrera: ${code}`)));
    });
    const batch = Promise.all(
      Array.from({ length: count }, () =>
        fetch(server.base + 'api/index.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...headers },
          body: JSON.stringify({ protocol: 1, document: doc() }),
        }).then(async (r) => ({ status: r.status, body: await r.json() })),
      ),
    );
    await new Promise((ok) => setTimeout(ok, 500));
    locker.stdin.end('release\n');
    return await batch;
  } finally {
    locker.kill('SIGKILL');
  }
}

const concurrentRate = await startServer({ SHARE_RATE_PER_WINDOW: '2' });
try {
  const responses = await concurrentBatch(concurrentRate, 24);
  assert(
    responses.filter((r) => r.status === 201).length === 2,
    '24 POST con 4 workers respetan exactamente el máximo de 2',
  );
  assert(
    responses.filter((r) => r.status === 429 && r.body.error === 'rate_limited').length === 22,
    'las otras 22 solicitudes reciben rate_limited',
  );
} finally {
  await concurrentRate.stop();
}

const concurrentQuota = await startServer({ SHARE_GLOBAL_FILES: '1' });
try {
  const responses = await concurrentBatch(concurrentQuota, 24);
  const created = responses.filter((r) => r.status === 201);
  assert(created.length === 1, '24 POST con 4 workers respetan la cuota global de 1');
  assert(
    responses.filter((r) => r.status === 429 && r.body.error === 'quota').length === 23,
    'la cuota rechaza las otras 23 solicitudes sin consumir capacidad',
  );
  const record = created[0].body;
  const deleted = await Promise.all(
    Array.from({ length: 12 }, () =>
      fetch(concurrentQuota.base + `api/index.php?id=${record.id}`, {
        method: 'DELETE',
        headers: { 'X-Share-Secret': record.secret },
      }),
    ),
  );
  assert(
    deleted.every((r) => [204, 404].includes(r.status)),
    'retiros concurrentes son idempotentes',
  );
  const stats = JSON.parse(
    spawnSync('php', ['public/api/admin.php', 'stats'], {
      env: { ...process.env, SHARE_STORAGE: concurrentQuota.storage },
      encoding: 'utf8',
    }).stdout,
  );
  assert(
    stats.files === 0 && stats.bytes === 0,
    'retiros concurrentes liberan una sola vez archivos y bytes',
  );
  const next = await fetch(concurrentQuota.base + 'api/index.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ protocol: 1, document: doc('next') }),
  });
  assert(next.status === 201, 'retirar permite volver a utilizar la cuota global');
} finally {
  await concurrentQuota.stop();
}

const concurrentIdempotency = await startServer();
try {
  const responses = await concurrentBatch(concurrentIdempotency, 12, {
    'X-Idempotency-Key': 'clave-concurrente-123456',
  });
  assert(
    responses.filter((r) => r.status === 201).length === 1,
    'una clave concurrente crea una sola publicación',
  );
  assert(
    responses.every((r) => [200, 201].includes(r.status)) &&
      new Set(responses.map((r) => r.body.id)).size === 1,
    'todos los reintentos concurrentes recuperan el mismo ID',
  );
} finally {
  await concurrentIdempotency.stop();
}

const maintenance = await startServer({ SHARE_MAINTENANCE: '1' });
try {
  const response = await fetch(maintenance.base + 'api/shares', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ protocol: 1, document: doc() }),
  });
  assert(response.status === 503, 'mantenimiento responde 503');
} finally {
  await maintenance.stop();
}

console.log('Integración PHP: TODAS LAS PRUEBAS PASARON');
