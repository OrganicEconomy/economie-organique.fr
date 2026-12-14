import { afterEach, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { copyOutputToGithubRepo } from './copy-output-to-github-repo.mjs';

describe('copyOutputToGithubRepo', () => {
  let workDir;
  let outputDir;
  let githubRepoDir;

  function writeFiles(directory, files) {
    for (const [name, content] of Object.entries(files)) {
      mkdirSync(dirname(join(directory, name)), { recursive: true });
      writeFileSync(join(directory, name), content);
    }
  }

  beforeEach(() => {
    workDir = mkdtempSync(join(tmpdir(), 'copy-output-'));
    outputDir = join(workDir, 'output');
    githubRepoDir = join(workDir, 'github-repo');
    mkdirSync(outputDir);
    mkdirSync(githubRepoDir);
  });

  afterEach(() => {
    rmSync(workDir, { recursive: true, force: true });
  });

  it('should keep the published app when copying the site output', () => {
    writeFiles(githubRepoDir, {
      'app/index.html': 'published app',
      'app/main-OLD.js': 'old',
    });
    writeFiles(outputDir, { 'index.html': 'new site' });

    copyOutputToGithubRepo({ outputDir, githubRepoDir });

    assert.equal(readFileSync(join(githubRepoDir, 'app', 'index.html'), 'utf8'), 'published app');
    assert.ok(existsSync(join(githubRepoDir, 'app', 'main-OLD.js')));
    assert.equal(readFileSync(join(githubRepoDir, 'index.html'), 'utf8'), 'new site');
  });

  it('should remove the published files that are no longer in the site output', () => {
    writeFiles(githubRepoDir, {
      'old-article.html': 'old',
      'tag/old.html': 'old',
    });
    writeFiles(outputDir, { 'index.html': 'new site' });

    copyOutputToGithubRepo({ outputDir, githubRepoDir });

    assert.ok(!existsSync(join(githubRepoDir, 'old-article.html')));
    assert.ok(!existsSync(join(githubRepoDir, 'tag')));
  });

  it('should keep the git history, the domain name, the license and the readme', () => {
    const kept = {
      '.git/HEAD': 'ref',
      CNAME: 'economie-organique.fr',
      LICENSE: 'MIT',
      'README.md': 'readme',
    };
    writeFiles(githubRepoDir, kept);
    writeFiles(outputDir, { 'index.html': 'new site' });

    copyOutputToGithubRepo({ outputDir, githubRepoDir });

    for (const [name, content] of Object.entries(kept)) {
      assert.equal(readFileSync(join(githubRepoDir, name), 'utf8'), content);
    }
  });

  it('should refuse to copy when the github repository folder does not exist', () => {
    const missingGithubRepoDir = join(workDir, 'not-cloned');
    writeFiles(outputDir, { 'index.html': 'new site' });

    assert.throws(
      () => copyOutputToGithubRepo({ outputDir, githubRepoDir: missingGithubRepoDir }),
      /not-cloned/,
    );
    assert.ok(!existsSync(missingGithubRepoDir));
  });
});
