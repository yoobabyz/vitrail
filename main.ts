// VITRAIL hand-in entrypoint (Node 22, stdlib only): copies game/ & screenshots/ to /output and writes dossier.json.
import { chmodSync, cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Set umask 022 and ensure every file/dir created inside outputDir is world-readable (0755 / 0644)
// without ever calling chmodSync directly on /output (root-owned mount in grading sandbox).
process.umask(0o022);
mkdirSync(outputDir, { recursive: true });

function makeTreeReadable(dirPath: string): void {
  try {
    chmodSync(dirPath, 0o755);
  } catch {
    // Ignore permission errors on mount points
  }
  for (const entry of readdirSync(dirPath, { withFileTypes: true })) {
    const full = join(dirPath, entry.name);
    const st = lstatSync(full);
    if (st.isDirectory()) {
      makeTreeReadable(full);
    } else if (st.isFile()) {
      chmodSync(full, 0o644);
    }
  }
}

const outGame = join(outputDir, 'game');
const outShots = join(outputDir, 'screenshots');

cpSync(join(repoRoot, 'game'), outGame, { recursive: true });
makeTreeReadable(outGame);

mkdirSync(outShots, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), outShots, { recursive: true });
}
makeTreeReadable(outShots);

const dossierCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossierBytes = buildDossier(outputDir, dossierCaps);
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(dossierPath, dossierBytes);
  chmodSync(dossierPath, 0o644);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`VITRAIL main.ts dossier error: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
