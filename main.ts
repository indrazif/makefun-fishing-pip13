// Panen Lele Juragan — packaging step for the fishing bounty.
// The playable game lives in game/ and the judge's stills in screenshots/;
// this entrypoint stages both into the output folder, then asks the
// bounty's vendored helper to summarise them into dossier.json.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(join(repoRoot, folder), join(outputDir, folder), { recursive: true });
}

// Caps handed to the helper mirror the grader's limits, so an oversized
// screenshot or game bundle is caught here rather than during judging.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(
  `panen lele juragan: game/ + 4 screenshots staged, dossier.json ${dossier.length} bytes -> ${outputDir}`,
);
