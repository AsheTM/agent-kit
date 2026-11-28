---
name: publish
description: "After the release PR or MR is merged: tag, GitHub or GitLab release with notes, build, check what gets published, hand npm publish to the user, then confirm it on npm and clean up. Use when the user says the release is merged, or asks to tag, publish or finish a release."
---

# Publish a merged release

`npm publish` is always run by the user, never by Claude.

## 1. Setup

Follow the `setup` skill and the host of the `ashetm-git:host` skill. If a release tool publishes from CI (changesets action, semantic-release, release-please with a publish job), tell the user to watch the CI run, and go to step 5.

## 2. Tag and release

1. Find the merge commit on the default branch: `gh pr view <N> --json mergeCommit --jq .mergeCommit.oid` or `glab mr view <N> -F json` (`merge_commit_sha`).
2. Tag it in the repository's format (the `setup` skill), lightweight or annotated as the last tags are (`git cat-file -t <last-tag>`). Push the tag.
3. Release on the host, with `--notes-file <notes>`:
   - GitHub: `gh release create "<tag>" --verify-tag`, final `--latest`, beta `--prerelease --latest=false`
   - GitLab: `glab release create "<tag>"`
   - Bitbucket: no releases, the tag is enough
4. Notes: one sentence, the install command, "What's new" with a short example, "Fixes", "Breaking changes" (or none), the merged PRs.

## 3. Build and check

1. `git switch <default branch>`, `git pull --ff-only`.
2. Build with the command of the `setup` skill, cache off if the tool has one (for Nx: `NX_DAEMON=false npx nx build <pkg> --skip-nx-cache`; if it prints nothing, run it again; if it hangs, `npx nx reset`).
3. In `<dir>`: the `version` in `package.json` is `X`, and `npm pack --dry-run` lists only what should ship (no `.env`, `.npmrc`, secrets or sources).

## 4. Hand over

Tell the user to run, from `<dir>` (never from the repository root when `<dir>` is a build folder or a package of a monorepo):

- final: `npm publish`
- beta: `npm publish --tag next` (without it, the beta becomes `latest`)

## 5. After the user publishes

1. Poll `npm view <package> dist-tags` in the background until `X` shows (npmjs takes 2 to 4 minutes).
2. Hotfix in git flow: open a PR from the default branch to `develop` with the `ashetm-git:pull-request` skill, to bring the fix back.
3. Ask before deleting the version and release branches, remote and local. Keep the tag.
