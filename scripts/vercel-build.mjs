import fs from 'fs';
import path from 'path';

// The live portfolio is built from `web/` (Vite) and synced to the repo root
// with `npm run deploy` inside `web/`. Vercel runs this root build command and
// expects the static output in `build/`, so mirror the root deploy artifacts.
const root = process.cwd();
const outDir = path.join(root, 'build');

const entries = [
  '.nojekyll',
  'assets',
  'favicon.ico',
  'favicon.svg',
  'icons.svg',
  'images',
  'index.html',
  'manifest.json',
  'models',
  'portfolio_shared_data.json',
  'profile.jpg',
  'res_primaryLanguage.json',
  'res_secondaryLanguage.json',
  'Stanislav_Temelkov_Resume_2026.pdf',
];

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const entry of entries) {
  const src = path.join(root, entry);
  if (!fs.existsSync(src)) {
    console.warn('skip missing:', entry);
    continue;
  }
  fs.cpSync(src, path.join(outDir, entry), { recursive: true });
}

console.log('Built static portfolio into build/');
