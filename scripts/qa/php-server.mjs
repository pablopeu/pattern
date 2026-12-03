import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:net';
import { mkdtemp, mkdir, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

/** Private, ephemeral PHP server; never reuses the LAN app or real share storage. */
export async function phpServer({
  directory = 'public',
  prefix = '/',
  env = {},
  workers = 4,
} = {}) {
  if (spawnSync('php', ['-v'], { stdio: 'ignore' }).status !== 0)
    throw Error('PHP no está disponible; la integración real es obligatoria.');
  if (!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(prefix)) throw Error('Prefijo de prueba inválido');
  const temp = await mkdtemp(join(tmpdir(), 'pattern-php-'));
  let server;
  let exited;
  const stop = async () => {
    process.removeListener('SIGTERM', interrupt);
    process.removeListener('SIGINT', interrupt);
    if (server?.pid) {
      try {
        process.kill(-server.pid, 'SIGTERM');
      } catch {}
      await Promise.race([exited, new Promise((ok) => setTimeout(ok, 1000))]);
      // The parent can exit before its PHP_CLI_SERVER_WORKERS children.
      try {
        process.kill(-server.pid, 'SIGKILL');
      } catch {}
    }
    await rm(temp, { recursive: true, force: true });
  };
  const interrupt = () => {
    void stop().finally(() => process.exit(1));
  };
  process.once('SIGTERM', interrupt);
  process.once('SIGINT', interrupt);
  try {
    const site = join(temp, 'site'),
      storage = join(temp, 'storage');
    const mount = prefix === '/' ? site : join(site, prefix.slice(1, -1));
    await mkdir(resolve(mount, '..'), { recursive: true });
    await symlink(resolve(directory), mount, 'dir');
    const socket = createServer();
    await new Promise((ok, no) => {
      socket.once('error', no);
      socket.listen(0, '127.0.0.1', ok);
    });
    const port = socket.address().port;
    await new Promise((ok) => socket.close(ok));
    const base = `http://127.0.0.1:${port}${prefix}`;
    server = spawn(
      'php',
      ['-S', `127.0.0.1:${port}`, '-t', site, resolve('scripts/php-dev-router.php')],
      {
        env: {
          ...process.env,
          SHARE_STORAGE: storage,
          SHARE_PUBLIC_BASE: base,
          SHARE_ENABLED: '1',
          SHARE_MAINTENANCE: '0',
          SHARE_RATE_PER_WINDOW: '50',
          SHARE_GLOBAL_BYTES: String(64 * 1024 * 1024),
          SHARE_GLOBAL_FILES: '100000',
          PATTERN_TEST_ROOT: resolve(directory),
          PATTERN_TEST_PREFIX: prefix,
          PHP_CLI_SERVER_WORKERS: String(workers),
          ...env,
        },
        detached: true,
        stdio: ['ignore', 'ignore', 'pipe'],
      },
    );
    let diagnostic = '';
    server.stderr.on('data', (chunk) => {
      diagnostic = (diagnostic + chunk).slice(-4000);
    });
    exited = new Promise((ok) => {
      server.once('exit', ok);
      server.once('error', ok);
    });
    for (let i = 0; i < 100; i++) {
      if (server.exitCode !== null) throw Error(`PHP no arrancó: ${diagnostic}`);
      try {
        const r = await fetch(base + 'api/index.php', { signal: AbortSignal.timeout(1000) });
        if ([400, 405, 503].includes(r.status)) return { base, storage, stop };
      } catch {}
      await new Promise((ok) => setTimeout(ok, 50));
    }
    throw Error(`PHP no respondió: ${diagnostic}`);
  } catch (error) {
    await stop();
    throw error;
  }
}
