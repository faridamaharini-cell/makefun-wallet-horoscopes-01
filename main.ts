// make.fun entry: Wallet Horoscopes for Next Week
// Program harness (program/v1, Node 22). Writes one horoscope line to
// <output dir>/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ENTRY =
  'Next week, Mercury retrogrades through your wallet: the coin you sell moons, the one you buy dumps by breakfast.';

function resolveOutputDir() {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim()) return fromEnv;
  // Local fallback: when /output is not writable (e.g. a dev machine),
  // write next to this script instead of crashing.
  try {
    mkdirSync('/output', { recursive: true });
    return '/output';
  } catch {
    return join(dirname(fileURLToPath(import.meta.url)), 'output');
  }
}

const outDir = resolveOutputDir();
// Gate self-check: the sealed scorer only accepts UTF-8 text of 1-140
// characters, so refuse to write anything outside that range.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry is ${charCount} chars, outside the 1-140 gate`);
}
const wordCount = ENTRY.trim().split(/\s+/).length;
if (wordCount > 20) {
  throw new Error(`entry is ${wordCount} words, over the 20-word cap`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
// Determinism guard: the bytes on disk must be exactly ENTRY, no trailing
// newline or encoding drift.
if (readFileSync(join(outDir, 'entry.txt'), 'utf8') !== ENTRY) {
  throw new Error('entry.txt does not match the entry text');
}
