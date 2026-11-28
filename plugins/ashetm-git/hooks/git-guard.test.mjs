// Run with: node --test plugins/ashetm-git/hooks/*.test.mjs
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { check } from './git-guard.mjs';

test('blocks Claude attribution', () => {
  assert.ok(check('git commit -m "fix: x\n\nCo-Authored-By: Claude Opus <noreply@anthropic.com>"'));
  assert.ok(check('gh pr create --body "🤖 Generated with [Claude Code](https://claude.com/claude-code)"'));
  assert.ok(check('gh issue create --body "Generated with Claude Code"'));
  assert.ok(check('glab issue create --description "🤖 Generated with [Claude Code](https://claude.com/claude-code)"'));
  assert.ok(check('glab mr create --description "Co-Authored-By: Claude <noreply@anthropic.com>"'));
  assert.ok(check('bb pr create --description "Generated with Claude Code"'));
  assert.ok(check('curl -X POST https://api.bitbucket.org/2.0/repositories/w/r/pullrequests -d \'{"description":"Generated with Claude Code"}\''));
});

test('reads message files', () => {
  const dir = mkdtempSync(join(tmpdir(), 'git-guard-'));
  writeFileSync(join(dir, 'bad.md'), 'Body\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)');
  writeFileSync(join(dir, 'good.md'), 'Body\n\nCloses #1');

  assert.ok(check('gh pr create --body-file bad.md', dir));
  assert.ok(check(`git commit -F "${join(dir, 'bad.md')}"`));
  assert.ok(check('gh release create v1 --notes-file=bad.md', dir));
  assert.equal(check('gh pr create --body-file good.md', dir), null);
  assert.equal(check('gh pr create --body-file missing.md', dir), null);
});

test('blocks force-pushes to main or master', () => {
  assert.ok(check('git push --force origin main'));
  assert.ok(check('git push --force-with-lease="main:5a5483a" origin d59fd39:refs/heads/main'));
  assert.ok(check('git push origin +HEAD:main'));
  assert.ok(check('git push -f origin master'));
  assert.ok(check('git push origin +HEAD:master'));
});

test('lets normal commands run', () => {
  assert.equal(check('git commit -m "fix(ng-ether): Read the balance\n\nCloses #66"'), null);
  assert.equal(check('git push origin main'), null);
  assert.equal(check('git push origin master'), null);
  assert.equal(check('git push --force-with-lease origin feat/x'), null);
  assert.equal(check('npm run build'), null);
});
