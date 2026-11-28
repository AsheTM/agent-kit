---
name: host
description: Detect where the repository is hosted (GitHub, GitLab or Bitbucket), the CLI to use and its login, and choose labels from the existing ones. Used by the issue, pull-request and release skills before talking to the host.
---

# Host

## 1. Detect the host

Read `git remote get-url origin`:

| Remote contains | Host | CLI | Login check |
| --- | --- | --- | --- |
| `github.com` (or a GitHub Enterprise host) | GitHub | `gh` | `gh auth status` |
| `gitlab` (or a self-hosted GitLab) | GitLab | `glab` | `glab auth status` |
| `bitbucket.org` | Bitbucket Cloud | none official, see below | |

For a self-hosted domain, try `gh auth status --hostname <host>` and `glab auth status --hostname <host>`. Ask the user if nothing matches.

If the CLI is missing or not logged in, stop and tell the user the command to run (`gh auth login`, `glab auth login`). Never ask for a token in the chat.

On Windows, `gh` may not be on the PATH: try `/c/Program Files/GitHub CLI/gh.exe`.

### Bitbucket

Atlassian has no official Bitbucket CLI. In this order:

1. a community CLI the user already has installed and logged in (`bb`, `bitbottle`): check with `command -v`
2. the REST API (`https://api.bitbucket.org/2.0/repositories/<workspace>/<repo>/...`), with a token the user has already set in an environment variable: ask which one, never print it

Ask the user before the first call. Bitbucket issues are often off (Jira is used instead): check, and ask for the Jira project if so. Bitbucket pull requests have no labels.

## 2. Labels

1. List the existing labels: `gh label list` or `glab label list`.
2. Pick the ones that match the change (for example `bug`, `enhancement` or `feature`, `documentation`, `release`), with the repository's exact names.
3. If no existing label fits, propose the new label (name, color, description) and wait for the user's OK, then `gh label create` or `glab label create`. Never create a label without approval.

## 3. Rules

- Assign the logged-in user (`--assignee @me`) unless the user says otherwise.
- No Claude attribution in titles, bodies or comments (the plugin's hook blocks it).
- If a call times out, check what exists (`gh issue list`, `gh pr list`, `git ls-remote`) before retrying, so nothing is created twice.
