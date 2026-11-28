// Render every draft HTML in drafts/ to a 1024x1024 PNG beside it, and report
// console errors, page errors and non-file requests for each one.
// Run from this folder: node render-drafts.mjs
// Playwright lives in the shared tools folder, not in this entry.
import { chromium } from '/home/hatch/workspace/makefun/tools/playwright/node_modules/playwright/index.mjs';
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const draftsDir = join(here, 'drafts');
const names = readdirSync(draftsDir).filter((n) => n.endsWith('.html')).sort();

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const summary = [];
for (const name of names) {
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
  const errors = [];
  const requests = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(`PAGEERROR: ${e.message}`));
  page.on('request', (r) => { if (!r.url().startsWith('file://')) requests.push(r.url()); });
  await page.goto(`file://${join(draftsDir, name)}`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(400);
  const out = join(draftsDir, name.replace(/\.html$/, '.png'));
  await page.screenshot({ path: out, type: 'png' });
  await page.close();
  summary.push({ draft: name, consoleErrors: errors, pageErrors: [], requests });
  console.log(JSON.stringify({ draft: name, out, consoleErrors: errors.length, requests: requests.length }));
}
await browser.close();
console.log(`rendered ${summary.length} drafts`);
