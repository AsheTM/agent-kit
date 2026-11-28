---
name: fix
description: "Fix one bug in an npm package, proven by a test that fails on the old code, then issue, branch, README note, CHANGELOG and commits (with the ashetm-git skills). Use when the user reports a bug in a package or one is found while testing. Also used by the ashetm-git milestone skill for each bug issue."
---

# Fix a bug

Work one fix at a time.

1. **Setup** with the `setup` skill.
2. **Reproduce.** Write a test that fails on the current code. Stop and tell the user if it does not fail.
3. **Propose.** Explain the cause in one or two sentences, the planned fix, and its **semver impact**: a patch, or a major if users rely on the wrong behaviour. Wait for the user's OK (inside a `milestone` run, the plan approval covers it).
4. **Issue** with the `ashetm-git:issue` skill, unless it exists: a bug label from the existing ones, title `[<pkg>] <symptom>` in a monorepo.
5. **Branch** with the `ashetm-git:branch` skill (inside a `milestone` run, the milestone skill gives it):
   - the bug is not released yet: the branch of the coming version (`<type>/<package>@vNN`) if it exists, otherwise a new `bugfix/<package>@vNN` (or `fix/`, as the repository does)
   - the bug is in the released version and the user wants it out now: a new `hotfix/<package>@vNN`

   Ask the user for `NN` or which case it is if unclear.
6. **Fix** the root cause in the shared code. Grep every caller first.
7. **Prove.** Stash only the fix, so the new test stays: `git stash push -- <changed source files>`. Run the new test: it must fail. `git stash pop`, run it again: it must pass. Then the full tests, lint and build, with the commands of the `setup` skill.
8. **Document**, without asking:
   - a README note where the changed behaviour is described
   - the change log entry the repository uses (a line in `CHANGELOG.md` under the coming version, in its format, or a changeset with `npx changeset`)
9. **Commit** with the `ashetm-git:commit` skill, without its approval step: one or more commits, only the files of this fix, `fix(<pkg>): <Capitalized subject>` style, `Closes #N` in the last one. At the end, list the commits (`git log --oneline <base>..HEAD`); the user may ask to rewrite them (see "Rewrite the branch history" in the `ashetm-git:commit` skill).
