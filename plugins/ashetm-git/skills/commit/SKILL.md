---
name: commit
description: Write and make a commit in a git repository, with Conventional Commits, after the user approves the diff. Use when the user asks to commit, or when a change is ready to commit.
---

# Commit

1. **Branch.** Check the current branch (`git branch --show-current`). If it is the default branch (`main`, `master`) or `develop`, do not commit there: follow the `branch` skill to pick or create the right branch (`git switch -c <branch>` keeps the uncommitted changes), then go on here. Ask the user only if the `branch` skill cannot decide.
2. **Scope.** Stage only the files of this change: `git add <files>`, never `git add -A` or `git add .`. Leave untracked files the user did not ask for (for example `.npmrc`).
3. **Message.** Conventional Commits, following the style of the last commits (`git log --oneline -20`):
   - change in a package of a monorepo: `type(<pkg>): Capitalized subject`, for example `fix(ng-ether): Read the balance only with a connected account`
   - change of the whole repository: `type: Capitalized subject`, without scope
   - types: `feat`, `fix`, `chore`, `docs`, `refactor`, `style`, `test`, `perf`, `build`, `ci`
   - subject in the imperative, no final period
   - body `Closes #N` when an issue exists (Bitbucket with Jira: the Jira key, for example `PROJ-12`)
   - no Claude attribution (the plugin's hook blocks it)
4. **Approval.** Show the diff (or a summary of the files for a large change) and the message. Wait for the user's OK before `git commit`. Skip this step when the calling skill says so (`milestone`, or a `feature` or `fix` skill on its own work branch): commit, and list the commits at the end instead.

## Rewrite the branch history

Only when the user asks (squash, reword, reorder, split), and only on a work branch, never on `main`, `master` or `develop`:

- squash all into one: `git reset --soft <base>` (`<base>` = `git merge-base HEAD origin/<target>`), then one new commit
- fold fixes into earlier commits: `git commit --fixup <hash>`, then `GIT_SEQUENCE_EDITOR=: git rebase -i --autosquash <base>` (no editor opens)
- reword or reorder: plan the new list, show it, then rebuild it with `git reset --soft <base>` and new commits

Show the new `git log --oneline <base>..HEAD` after. If the branch was already pushed, ask before `git push --force-with-lease origin <branch>`.
