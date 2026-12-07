import {
  copyFileSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/**
 * Recursively copy regular files and directories in sorted order, skipping dotfiles
 * and rejecting symbolic links or special files for deterministic, safe output.
 */
function copyDirectoryTree(sourceDir: string, targetDir: string): void {
  const sourceStat = lstatSync(sourceDir);
  if (!sourceStat.isDirectory() || sourceStat.isSymbolicLink()) {
    throw new Error(`Expected a plain directory at ${sourceDir}`);
  }
  mkdirSync(targetDir, { recursive: true });
  const names = readdirSync(sourceDir).sort();
  for (const name of names) {
    if (name.startsWith('.')) continue;
    const srcPath = join(sourceDir, name);
    const dstPath = join(targetDir, name);
    const entryStat = lstatSync(srcPath);
    if (entryStat.isSymbolicLink()) {
      throw new Error(`Symbolic links are not permitted: ${srcPath}`);
    }
    if (entryStat.isDirectory()) {
      copyDirectoryTree(srcPath, dstPath);
    } else if (entryStat.isFile()) {
      copyFileSync(srcPath, dstPath);
    } else {
      throw new Error(`Unsupported file type at ${srcPath}`);
    }
  }
}

function main(): void {
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
  mkdirSync(outputDir, { recursive: true });

  for (const folder of ['game', 'screenshots']) {
    const src = join(repoRoot, folder);
    const dst = join(outputDir, folder);
    rmSync(dst, { recursive: true, force: true });
    copyDirectoryTree(src, dst);
  }

  const dossierBytes = buildDossier(outputDir, DOSSIER_CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossierBytes);
}

main();
