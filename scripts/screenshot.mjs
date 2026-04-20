import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdir, rm } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const OUT_DIR = resolve(ROOT, 'screenshots');
const BASE_URL = process.env.BASE_URL ?? 'http://localhost:4173';

const PAGES = [
  { path: '/',            name: 'dashboard' },
  { path: '/processes',   name: 'processes' },
  { path: '/tasks',       name: 'tasks' },
  { path: '/components',  name: 'components' },
  { path: '/custom',      name: 'custom' },
];

const VIEWPORT = { width: 1440, height: 900 };

async function waitForServer(url, timeoutMs = 30_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Server at ${url} did not become ready in ${timeoutMs}ms`);
}

function startPreview() {
  const proc = spawn('npm', ['run', 'preview', '--', '--port', '4173', '--strictPort'], {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: process.platform === 'win32',
    detached: process.platform !== 'win32',
  });
  proc.stdout.on('data', (d) => process.stdout.write(`[preview] ${d}`));
  proc.stderr.on('data', (d) => process.stderr.write(`[preview] ${d}`));
  return proc;
}

function stopPreview(proc) {
  if (!proc || proc.killed) return;
  if (process.platform === 'win32') {
    // npm spawns a child vite process; taskkill the whole tree
    spawn('taskkill', ['/pid', String(proc.pid), '/f', '/t'], { stdio: 'ignore' });
  } else {
    try { process.kill(-proc.pid, 'SIGTERM'); } catch { proc.kill('SIGTERM'); }
  }
}

async function main() {
  await rm(OUT_DIR, { recursive: true, force: true });
  await mkdir(OUT_DIR, { recursive: true });

  const useExternal = !!process.env.BASE_URL;
  const server = useExternal ? null : startPreview();

  try {
    await waitForServer(BASE_URL);

    const browser = await chromium.launch();
    try {
      const context = await browser.newContext({
        viewport: VIEWPORT,
        deviceScaleFactor: 2,
      });
      const page = await context.newPage();

      for (const route of PAGES) {
        await page.goto(`${BASE_URL}${route.path}`, { waitUntil: 'networkidle' });
        // Allow webfonts to settle
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(200);

        const file = resolve(OUT_DIR, `${route.name}.png`);
        await page.screenshot({ path: file });
        console.log(`✓ ${file}`);
      }

      await context.close();
    } finally {
      await browser.close();
    }
  } finally {
    if (server) {
      stopPreview(server);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
}).then(() => {
  // Force exit; spawned grandchildren on Windows can otherwise keep the loop alive
  process.exit(0);
});
