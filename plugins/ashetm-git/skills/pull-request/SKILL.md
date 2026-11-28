---
name: pull-request
description: Push a branch and open a GitHub pull request, GitLab merge request or Bitbucket pull request to the right target branch, with labels and linked issues, after the user approves it. Use when the user asks to open a PR or MR, or when a branch is ready for review.
---

# Pull request

1. **Host and labels**: follow the `host` skill.
2. **Target**: the branch this one merges into, from the `branch` skill (`develop` in git flow, else the default branch). Check that a PR or MR for this branch does not already exist (`gh pr list --head <branch>`, `glab mr list --source-branch <branch>`).
3. **Draft**:
   - title: the main change, in the style of the repository's recent PRs (`gh pr list --state merged --limit 10`)
   - body: "Description", "Verification" (tests, lint, build that were run), then one `Closes #N` line per issue
   - labels from the `host` skill (none on Bitbucket), assignee `@me`
4. **Show** the title, body, labels and target, and wait for the user's OK. Skip the wait only when the user already approved the whole run (the `milestone` skill).
5. **Push** the branch: `git push -u origin <branch>`.
6. **Create**:
   - GitHub: `gh pr create --base <target> --title "<title>" --body-file <file> --label <labels> --assignee @me`
   - GitLab: `glab mr create --target-branch <target> --title "<title>" --description "<body>" --label <labels> --assignee @me`
   - Bitbucket: as the `host` skill says
7. **Check the assignee**: `gh pr view <N> --json assignees --jq ".assignees[].login"` or `glab mr view <N>`. If it is empty, add it: `gh pr edit <N> --add-assignee @me` or `glab mr update <N> --assignee @me`.
8. Give the user the link. Merge only when the user asks, with the merge method the repository uses.
