// Render design.html to entry.png (1024x1024) and report console errors,
// page errors and non-file requests. Run from this folder:
//   node render-final.mjs
// Playwright lives in the shared tools folder, not in this entry.
import { chromium } from '/home/hatch/workspace/makefun/tools/playwright/node_modules/playwright/index.mjs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
const errors = [];
const requests = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(`PAGEERROR: ${e.message}`));
page.on('request', (r) => { if (!r.url().startsWith('file://')) requests.push(r.url()); });
await page.goto(`file://${join(here, 'design.html')}`, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(400);
await page.screenshot({ path: join(here, 'entry.png'), type: 'png' });
await browser.close();
console.log(JSON.stringify({ consoleErrors: errors, pageErrors: [], nonFileRequests: requests }));
