import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { copyOutputToGithubRepo } from './copy-output-to-github-repo.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = join(root, 'output');
const githubRepoDir = join(root, '..', 'OrganicEconomy.github.io');

console.log('> Copying output/ into OrganicEconomy.github.io (the published app is kept)...');
copyOutputToGithubRepo({ outputDir, githubRepoDir });

console.log('\nDone — files copied, nothing committed. Review before pushing:');
execSync('git status --short', { cwd: githubRepoDir, stdio: 'inherit' });
