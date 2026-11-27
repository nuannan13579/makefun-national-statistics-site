// Aurelia statistics site — hand-in program.
//
// What this does, in plain terms: it gathers the finished site and drops
// it where the grader looks. The site lives in app/ (plain HTML, CSS and
// JavaScript, no build step, nothing fetched from the network) and the
// screenshots of it live in screenshots/. This program copies both folders
// next to the dossier that describes them, dossier.json, into the output
// directory.
//
// The dossier is written by buildDossier from vendor/makefun-frontend.ts,
// which is the kit's own copy and must stay untouched: the scorer rebuilds
// the dossier with its identical copy and expects the same bytes.
//
// Runs on Node 22 with the standard library only — nothing to install.
// Inside the grader the output directory is /output; anywhere else, set
// MAKEFUN_OUTPUT_DIR to say where the files should go:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Where this file sits, and where the finished entry should land.
const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's limits, as the kit states them: the dossier text is capped
// at 160 KiB; at most 4 screenshots, each at most 256 KiB; app/ holds at
// most 993 files and directories and 16 MiB in all. Only the text cap
// changes what buildDossier writes — the rest make it refuse an entry the
// scorer would refuse anyway, so a failure here means the entry is not
// ready to hand in.
const DOSSIER_OPTIONS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

// Copy a folder from the repository into the output directory when it is
// there, creating the destination first. Screenshots are optional in the
// sense that an empty folder is still a folder: the directory is always
// created, the files only copied when they exist.
function stageFolder(name) {
  const from = path.join(repoRoot, name);
  const to = path.join(outDir, name);
  fs.mkdirSync(to, { recursive: true });
  if (fs.existsSync(from)) fs.cpSync(from, to, { recursive: true });
}

function handIn() {
  fs.mkdirSync(outDir, { recursive: true });
  stageFolder('app');
  stageFolder('screenshots');
  const dossier = buildDossier(outDir, DOSSIER_OPTIONS);
  fs.writeFileSync(path.join(outDir, 'dossier.json'), dossier);
}

handIn();
