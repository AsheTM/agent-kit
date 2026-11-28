---
name: branch
description: Pick or create the right git branch for a change, following the repository's workflow (git flow or trunk-based). Use before starting a feature, a fix, a hotfix, a chore or a release, or when the user is on the default branch and about to commit.
---

# Branch

1. **Detect the workflow.** `git fetch`, then:
   - **git flow** if `git config --get-regexp '^gitflow\.'` returns something, or a `develop` branch exists (`git branch -a --list '*develop'`)
   - otherwise **trunk-based**: work branches start from the default branch (`git symbolic-ref --short refs/remotes/origin/HEAD`, usually `main` or `master`)

   Ask the user if it is unclear.
2. **Detect the names** the repository already uses: `git branch -a` (`feat/` or `feature/`, `bugfix/` or `fix/`, `main` or `master`). Follow them. Use the table below only for what the repository does not show.
3. **Pick the branch type.**

   git flow:

   | Branch | From | Merged into |
   | --- | --- | --- |
   | `feat/<name>` | `develop` | `develop` |
   | `bugfix/<name>` | `develop` | `develop` |
   | `chore/<name>` | `develop` | `develop` |
   | `docs/<name>` (documentation only) | `develop` | `develop` |
   | `release/<name>` | `develop` | default branch, then `develop` |
   | `hotfix/<name>` | default branch | default branch, then `develop` |

   trunk-based: `feat/`, `fix/`, `docs/` or `chore/<name>`, from the default branch, merged back into it.
4. **Name.** `<name>` is short kebab-case (`feat/wallet-balance`), or the issue key if the repository does so (`fix/42-null-balance`, `feat/PROJ-12-login`). For a package version, the calling skill gives it (for example `feat/@ashetm/ng-ether@v20`).
5. **Switch.** If a branch for this change already exists, `git switch <branch>`. Otherwise `git switch -c <branch> --no-track origin/<from>`: without `--no-track`, a plain `git push` could push to `<from>`. The first push sets the upstream (`git push -u origin <branch>`).
6. **Never** commit directly on the default branch or `develop`.
