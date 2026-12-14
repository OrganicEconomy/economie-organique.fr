import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

console.log('> Running Pelican (production config)...');
execSync('python3 -m pelican content -o output -s publishconf.py', { cwd: root, stdio: 'inherit' });

console.log('\nDone. Check output/, then run `npm run pushToGithub`.');
