# ashetm-git

Git workflow skills for Claude Code on GitHub, GitLab and Bitbucket: branches, commits, issues, pull requests and whole milestones, with a hook that blocks Claude attribution and force-pushes to `main` or `master`.

## Install

```text
/plugin marketplace add AsheTM/agent-kit
/plugin install ashetm-git@ashetm
```

## Skills

Claude uses a skill when your request matches it, or you call it with `/ashetm-git:<skill>`.

| Skill | What it does |
| --- | --- |
| `branch` | Picks or creates the branch for a change. Detects git flow (`develop`) or trunk-based, and follows the branch names the repository already uses. |
| `commit` | Conventional Commits in the style of the repository, only the files of the change, after your approval. Rewrites the branch history (squash, fixup, reword) when you ask. |
| `host` | Detects the host and its CLI (`gh`, `glab`, or a Bitbucket CLI / REST API), checks the login, and picks labels from the existing ones. New labels only after your approval. |
| `issue` | Creates an issue: checks for duplicates, drafts it, labels it, optionally in a milestone, and waits for your approval. |
| `pull-request` | Opens a pull request or merge request to the right target branch, with `Closes #N` lines. Never merges unless you ask. |
| `milestone` | Works through every open issue of a milestone: one branch per issue, rebased and merged with `--no-ff` into the integration branch you choose, one approval at the start, a summary of the branches and their commits, then the pull request. Creates the milestone and missing issues if needed. |

## Hook

`git-guard` runs before every Bash and PowerShell command and blocks:

- Claude attribution (`Co-Authored-By: Claude`, "Generated with Claude Code") in `git commit`, `gh` / `glab` issues, pull or merge requests and releases, Bitbucket calls, and the message files they read (`--body-file`, `-F`, `--notes-file`, `--file`)
- force-pushes to `main` or `master`

## Requirements

- `git`
- `gh` or `glab`, logged in, for issues and pull requests. Bitbucket has no official CLI: a community CLI (`bb`, `bitbottle`) or the REST API with your own token.
- Node.js, for the hook

## Tests

```bash
node --test plugins/ashetm-git/hooks/*.test.mjs
```
