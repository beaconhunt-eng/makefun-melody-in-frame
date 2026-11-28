// Melody in Frame (v2): ship the pre-rendered picture.
//
// The artwork itself is design.html — a hand-built "Your Melody" card
// (the opening eight notes of Ode to Joy on a treble staff, plus the
// Melody No. field) drawn in HTML/CSS with inline SVG, system fonts only,
// no network, no AI image generation. It was rendered once, in this build
// session, to entry.png with headless Chromium (see render-final.mjs).
//
// This entrypoint does no rendering and no fetching: it only copies that
// exact PNG to the grader's output directory, after checking it is really
// the 1024x1024 PNG the gate expects. Copying a fixed file means every
// run writes identical bytes.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const ONE_MIB = 1024 * 1024;
const SIDE = 1024;

function fail(message) {
  throw new Error(`entry.png rejected: ${message}`);
}

const folder = dirname(fileURLToPath(import.meta.url));
const png = readFileSync(join(folder, 'entry.png'));

if (png.length < PNG_SIGNATURE.length || !png.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
  fail('missing PNG signature');
}
if (png.readUInt32BE(16) !== SIDE || png.readUInt32BE(20) !== SIDE) {
  fail(`expected ${SIDE}x${SIDE}, got ${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`);
}
if (png.length > ONE_MIB) {
  fail(`${png.length} bytes exceeds the 1 MiB gate cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const destination = join(outDir, 'entry.png');
writeFileSync(destination, png);

// Read it back: a short or corrupted write must fail here, loudly,
// instead of handing the grader a bad file.
if (!readFileSync(destination).equals(png)) {
  fail('written file differs from entry.png');
}
// The grader collects the output as a different user.
chmodSync(destination, 0o644);
console.log(`wrote ${destination} (${png.length} bytes, ${SIDE}x${SIDE})`);
