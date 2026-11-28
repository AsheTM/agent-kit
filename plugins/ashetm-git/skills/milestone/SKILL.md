---
name: milestone
description: "Work through every open issue of a milestone (or a list of issues), one at a time: a branch per issue, rebased and merged with --no-ff into an integration branch (a new milestone branch, or develop, or the default branch, as the user chooses), without asking per commit, then a summary of the branches and their commits, and stop at the pull or merge request. The user approves the plan once at the start. Creates the milestone and the missing issues if they do not exist. Use when the user asks to do, finish or work through a milestone, a version, or a list of issues or tasks."
---

# Milestone

The user approves the plan once (step 3). That approval covers every commit of the run: do not ask again for commit messages. Still ask before anything the plan did not cover.

## 1. Host

Follow the `host` skill. Milestones:
- GitHub: `gh api "repos/{owner}/{repo}/milestones?state=open" --jq '.[] | "\(.number) \(.title) \(.open_issues)"'`
- GitLab: `glab api "projects/:fullpath/milestones?state=active"`
- Bitbucket: no milestones; use the Jira version or sprint the user names

If the user named no milestone, list the open ones and ask which. If the named milestone does not exist, plan to **create** it (title, description, due date if the user gave one), and confirm it in the plan (step 3).

## 2. Issues

List the milestone's open issues with their bodies and comments:
- GitHub: `gh issue list --milestone "<title>" --state open --json number,title,labels,body,assignees`, then `gh issue view <N> --comments` for each
- GitLab: `glab issue list --milestone "<title>"`, then `glab issue view <N> --comments`

Leave out issues assigned to someone else, or that already have an open PR or MR.

The user may also give work that is not in the milestone:
- an existing issue (`#N`): plan to **assign** it to the milestone
- work with no issue yet: search open issues first (`issue` skill, step 2); if none matches, plan to **create** it with the `issue` skill, in the milestone

## 3. Plan, and the only approval

Show, in one message:
- the issues in order: dependencies first ("depends on #N", "after #N"), then bugs, then features, then chores and docs
- one issue branch per issue, named with the `branch` skill (`feat/42-wallet-balance`, `fix/43-null-balance`)
- **the integration branch**, where the issue branches are merged. Ask the user which one:
  1. a new milestone branch (`<type>/<milestone-slug>`, or the name the calling skill gives, for example `feat/@ashetm/ng-ether@v20`), from `develop` in git flow, else from the default branch. Ends with a PR or MR. Recommended.
  2. `develop`, if it exists
  3. the default branch (`main`, `master` or other), if there is no `develop`
- what will be created or changed on the host: the new milestone, the new issues (title, labels), the issues assigned to the milestone
- every question about unclear issues (API, behaviour, scope), all at once

Wait for the user's OK and their answers. Nothing is changed before that.

Then, before the loop:
1. **Create the milestone** if it does not exist:
   - GitHub: `gh api "repos/{owner}/{repo}/milestones" -f title="<title>" -f description="<description>"` (plus `-f due_on="<YYYY-MM-DD>T00:00:00Z"` if given)
   - GitLab: `glab api "projects/:fullpath/milestones" -X POST -f title="<title>" -f description="<description>"` (plus `-f due_date="<YYYY-MM-DD>"`)
   - Bitbucket: ask the user to create the Jira version, or use the REST API as the `host` skill says
2. **Create the missing issues** with the `issue` skill, without its approval step, in the milestone (`--milestone "<title>"`).
3. **Assign the existing issues** to the milestone: `gh issue edit <N> --milestone "<title>"` or `glab issue update <N> --milestone "<title>"`.
4. **Integration branch**: `git fetch`, then create the milestone branch (`git switch -c <milestone-branch> --no-track origin/<from>`), or update the chosen `develop` or default branch (`git switch <branch>`, `git pull --ff-only`).

## 4. Loop, one issue at a time

For each issue, one after the other, never two in parallel:

1. **Branch.** `git switch <integration-branch>`, then `git switch -c <issue-branch>`: it starts from the integration branch with every issue merged so far.
2. Read the issue and its comments again.
3. Do the work. If a more specific installed skill fits (for example a `fix` or `feature` skill of another plugin), follow its steps, but skip its own approval and issue-creation steps: the plan covers them.
4. Run the tests, lint and build the repository has. Fix until they pass.
5. Commit with the `commit` skill, without the approval step: one or more commits, only this issue's files, `Closes #N` in the last one.
6. **Rebase** the issue branch on the integration branch: `git rebase <integration-branch>`. It is local and never pushed, so the rebase is safe. On a conflict, resolve it, run the tests again, `git rebase --continue`.
7. **Merge** without fast-forward: `git switch <integration-branch>`, then `git merge --no-ff <issue-branch> -m "Merge branch '<issue-branch>'"`. Run the tests on the integration branch.
8. Tell the user one line: `#N merged (<issue-branch>, <K> commits), <L> left`.

**Blocked** (tests still fail after 3 attempts, the issue needs a decision the plan did not cover, a secret, a paid service, or a destructive action): discard the uncommitted changes of this issue only, switch back to the integration branch, keep the issue branch unmerged, note why, and go on with the next issue. Stop the whole run if the next issues depend on the blocked one.

## 5. Summary, push, then stop

1. Run the full tests, lint and build on the integration branch.
2. **Summary of the branches**, from the merge commits (`git log --merges --first-parent --format="%h %s" origin/<integration-or-its-base>..<integration-branch>`, then `git log --oneline <merge>^1..<merge>^2` for each):

   ```
   feat/42-wallet-balance   #42  merged in 1a2b3c4
     5d6e7f8 feat(ng-ether): Add the balance signal
     9a8b7c6 test(ng-ether): Cover the balance without a wallet
   fix/43-null-balance      #43  merged in 2b3c4d5
     3c4d5e6 fix(ng-ether): Read the balance only with a connected account
   fix/44-timeout           #44  NOT MERGED: tests fail on Node 18 (3 attempts)
   ```

3. Push, depending on the integration branch:
   - **milestone branch**: push it and open the PR or MR with the `pull-request` skill, without the approval step: body with "Description", the summary, "Verification", one `Closes #N` line per merged issue, and a "Not done" section with the blocked issues and why.
   - **`develop` or the default branch**: show the summary and ask the user before `git push origin <branch>`. If the push is refused (protected branch), push the merged work as a milestone branch instead and open a PR or MR, as above.
4. Stop. Show the summary and the link. Keep the issue branches local; delete them only if the user asks.

## Rules

- Merge only issue branches, locally, into the integration branch the user chose. Never merge the milestone branch itself: the user does, through the PR or MR.
- Rebase only local issue branches that were never pushed. Never force-push. Push only the integration branch, and `develop` or the default branch only after the user's OK in step 5.
- Never commit directly on `develop` or the default branch: only `--no-ff` merges of issue branches go there.
- The user can stop the run at any time; then report where it stands.
