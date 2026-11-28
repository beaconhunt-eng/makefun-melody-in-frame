// Melody in Frame entry: the picture is the entry.png rendered from
// design.html at build time (a code-drawn "Your Melody" card: the opening
// eight notes of Ode to Joy on a treble staff, with their note names and
// Melody No. 042). This program only places that exact file at the
// grader's output path, with no network and no other input, so every run
// writes identical bytes.
//
// Run it outside the grader's container with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576;

const here = dirname(fileURLToPath(import.meta.url));
const bytes = readFileSync(join(here, 'entry.png'));

// Refuse to ship anything that is not the PNG the gate expects.
if (bytes.length < PNG_MAGIC.length || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error('entry.png is not a PNG file');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, 'entry.png');
writeFileSync(target, bytes);
// Verify the write round-tripped exactly: read the file back and compare
// byte for byte against what was written, so a truncated or corrupted
// output fails loudly here instead of reaching the grader.
const written = readFileSync(target);
if (!written.equals(bytes)) {
  throw new Error('output verification failed: entry.png on disk differs from the bytes written');
}
// The grader collects the output as another user: leave it world-readable.
chmodSync(target, 0o644);
