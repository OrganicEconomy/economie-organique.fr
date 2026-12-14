import { replaceDirContents } from './replace-dir-contents.mjs';

const PRESERVED_ENTRIES = ['.git', 'CNAME', 'LICENSE', 'README.md', 'app'];

export function copyOutputToGithubRepo({ outputDir, githubRepoDir }) {
  replaceDirContents(outputDir, githubRepoDir, { preserve: PRESERVED_ENTRIES });
}
