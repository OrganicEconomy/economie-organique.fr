import { existsSync } from 'node:fs';
import { replaceDirContents } from './replace-dir-contents.mjs';

const PRESERVED_ENTRIES = ['.git', 'CNAME', 'LICENSE', 'README.md', 'app'];

function assertGithubRepoIsCloned(githubRepoDir) {
  if (!existsSync(githubRepoDir)) {
    throw new Error(`No github repository found at ${githubRepoDir}: clone it there first.`);
  }
}

export function copyOutputToGithubRepo({ outputDir, githubRepoDir }) {
  assertGithubRepoIsCloned(githubRepoDir);
  replaceDirContents(outputDir, githubRepoDir, { preserve: PRESERVED_ENTRIES });
}
