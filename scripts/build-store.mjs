import { cpSync, copyFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
// Preserve the original bundled STORE HTML without reprocessing it.
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('public', 'dist', { recursive: true });
copyFileSync('index.html', 'dist/index.html');
if (!existsSync('dist/index.html')) throw new Error('Missing STORE index.html');
console.log('STORE static build complete.');