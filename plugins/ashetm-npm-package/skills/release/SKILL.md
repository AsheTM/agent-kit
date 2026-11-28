---
name: release
description: "Prepare a new version of an npm package, final or beta: pick the semver version from the commits, bump, CHANGELOG, lockfile, checks, then open the release PR or MR and stop. The publish skill does the rest after the merge. Use when the user asks to release, bump or prepare a version."
---

# Release: prepare the version

`X` is the new package version, `Y` the workspace version (only if the root `package.json` has one). Beta: `X` is like `20.7.0-beta.0`, published later with the npm tag `next`.

## 1. Setup

Follow the `setup` skill. If a release tool is set up, follow it instead of steps 3 and 4:

- changesets: `npx changeset version` on the version branch, then commit
- Nx release: `npx nx release version <X>`, then commit
- release-please or semantic-release: they run in CI; tell the user to merge the release PR the tool opens, and stop

## 2. Version

List the changes since the last tag of the package: `git log --oneline <last-tag>..HEAD -- <package folder>`. The highest wins:

- a `!` or a `BREAKING CHANGE:` footer: **major**
- a `feat`: **minor**
- only `fix`, `perf` and others: **patch**

Show `X` (and `Y`), with the commits that decided it. Wait for the user's OK: it is the only approval before the PR.

## 3. Branch and bump commits

Branch with the `ashetm-git:branch` skill: the version branch (`<type>/<package>@vNN`) if it exists, otherwise a new `chore/<package>@vX`.

Commits with the `ashetm-git:commit` skill, without its approval step, in this order:

1. `chore(<pkg>): Upgrade <pkg> version to X`: the version in the package's `package.json` (`npm version X --no-git-tag-version` in its folder, or the package manager's equivalent), and the CHANGELOG heading of the coming version renamed to `X`, in its format
2. only if the root has a version: `chore: Upgrade workspace version to Y`, and the root CHANGELOG entry, in its format
3. `chore(<pkg>): Update the lockfile`: `npm install --package-lock-only`, `pnpm install --lockfile-only`, or `yarn install --mode update-lockfile`

In a single-package repository, drop the `(<pkg>)` scope.

## 4. Checks

Run the tests, lint and build. Then the `verify-app` skill on the packed build: one app for a minor or patch, its full matrix for a major. Stop on any failure.

## 5. Pull or merge requests, then stop

With the `ashetm-git:pull-request` skill, without its approval step (step 2 covered it). Title `Release <package> vX` (plus `with <main feature>` for a minor or major), labels from the existing ones (for example `release`), body with the changes, the checks, one `Closes #N` line per issue.

- git flow: PR of the version branch to `develop`. When the user has merged it, create `release/<package>@vX` from `origin/develop` and open its PR to the default branch.
- trunk-based: one PR of the version branch to the default branch.
- hotfix: PR of `hotfix/<package>@vNN` to the default branch.

Merge only when the user asks. Stop when the last PR is open, and tell the user: after the merge, run the `publish` skill.
