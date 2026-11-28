---
name: issue
description: Create a GitHub, GitLab or Bitbucket (or Jira) issue for a bug, a feature or a task, with the right labels, after the user approves it. Use when the user asks to open an issue or ticket, or when a fix or feature needs one.
---

# Issue

1. **Host and labels**: follow the `host` skill.
2. **Check for duplicates**: search open issues for the same subject (`gh issue list --search "<words>"`, `glab issue list --search "<words>"`). If one exists, use it.
3. **Draft**:
   - title: `[<scope>] <short subject>` in a monorepo (for example `[ng-ether] Balance is null after connecting`), else `<short subject>`
   - bug body: "Description", "Steps to reproduce", "Expected", "Actual"
   - feature body: "Description", the agreed API or behaviour, "Example"
   - labels from the `host` skill, assignee `@me`, milestone if one is given (`--milestone "<title>"`)
4. **Show** the title, body and labels, and wait for the user's OK. Skip the wait only when the user already approved the whole run (the `milestone` skill).
5. **Create**:
   - GitHub: `gh issue create --title "<title>" --body-file <file> --label <labels> --assignee @me`
   - GitLab: `glab issue create --title "<title>" --description "<body>" --label <labels> --assignee @me`
   - Bitbucket / Jira: as the `host` skill says
6. Give the user the issue number and link. The commit uses it (`Closes #N`).
