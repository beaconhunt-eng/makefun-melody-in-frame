// Capture the four 1280x800 JPEG screenshots listed in shots.json.
// Run from this folder: node shots.mjs
// Playwright lives in the shared tools folder, not in this entry.
// The full-page and phone shots use a throwaway wrapper page in /tmp that
// shows design.html scaled to fit; the detail shots are 1.25x clips of
// the 1024x1024 render, resized to 1280x800 with ffmpeg afterwards.
import { chromium } from '/home/hatch/workspace/makefun/tools/playwright/node_modules/playwright/index.mjs';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const designUrl = `file://${join(here, 'design.html')}`;

function wrapper(scale, bg) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>`
    + `* { margin: 0; padding: 0; box-sizing: border-box; }`
    + `html, body { width: 1280px; height: 800px; overflow: hidden; background: ${bg}; }`
    + `iframe { border: 0; width: 1024px; height: 1024px; transform: scale(${scale}); transform-origin: top left; }`
    + `.wrap { position: absolute; left: ${(1280 - 1024 * scale) / 2}px; top: ${(800 - 1024 * scale) / 2}px; }`
    + `</style></head><body><div class="wrap"><iframe src="${designUrl}"></iframe></div></body></html>`;
}

writeFileSync('/tmp/mf-shots-full.html', wrapper(800 / 1024, '#e8e2d4'));
writeFileSync('/tmp/mf-shots-phone.html', wrapper(390 / 1024, '#dfe6ee'));

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto('file:///tmp/mf-shots-full.html', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(500);
await page.screenshot({ path: join(here, 'screenshots', '1-full-page.jpg'), type: 'jpeg', quality: 85 });
await page.goto('file:///tmp/mf-shots-phone.html', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(500);
await page.screenshot({ path: join(here, 'screenshots', '4-phone-390px.jpg'), type: 'jpeg', quality: 85 });
// Detail clips (1024x640 each) are saved to /tmp, then resized to
// 1280x800 JPEGs with:
//   ffmpeg -y -i /tmp/mf-top.png -vf scale=1280:800 screenshots/2-top-detail.jpg
//   ffmpeg -y -i /tmp/mf-bottom.png -vf scale=1280:800 screenshots/3-bottom-detail.jpg
const detail = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
await detail.goto(designUrl, { waitUntil: 'domcontentloaded' });
await detail.waitForTimeout(400);
await detail.screenshot({ path: '/tmp/mf-top.png', clip: { x: 0, y: 0, width: 1024, height: 640 } });
await detail.screenshot({ path: '/tmp/mf-bottom.png', clip: { x: 0, y: 384, width: 1024, height: 640 } });
await browser.close();
console.log('full-page and phone shots done');
