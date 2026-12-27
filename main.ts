// Gary, The Reliable One — entry for u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce.
// Gary's whole pitch is showing up, vest and thermos ready.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The submitted sentence, kept exactly as written.
const line = "Meet Gary: not magical, not fast, but he owns a reflective vest, a thermos, and has never once called in sick during a blizzard.";

// Re-check the kit gate at runtime so a bad edit fails here, not later.
const cap = 160;
if ([...line].length > cap || line.includes('\n')) {
  throw new Error(`line breaks the ${cap}-character one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
