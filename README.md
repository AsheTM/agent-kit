# agent-kit

Claude Code plugins for working on git repositories and npm packages, published as the `ashetm` marketplace.

## Install

In Claude Code:

```text
/plugin marketplace add AsheTM/agent-kit
/plugin install ashetm-git@ashetm
```

## Plugins

### ashetm-git

Git workflow for GitHub, GitLab and Bitbucket. Claude uses these skills when your request matches them, or you call them with `/ashetm-git:<skill>`.

| Skill | What it does |
| --- | --- |
| `branch` | Picks or creates the branch for a change. Detects git flow (`develop`) or trunk-based, and follows the branch names the repository already uses. |
| `commit` | Conventional Commits in the style of the repository, only the files of the change, after your approval. Rewrites the branch history (squash, fixup, reword) when you ask. |
| `host` | Detects the host and its CLI (`gh`, `glab`, or a Bitbucket CLI / REST API), checks the login, and picks labels from the existing ones. |
| `issue` | Creates an issue: checks for duplicates, drafts it, labels it, and waits for your approval. |
| `pull-request` | Opens a pull request or merge request to the right target branch, with `Closes #N` lines. Never merges unless you ask. |
| `milestone` | Works through every open issue of a milestone, one branch per issue merged with `--no-ff`, with one approval at the start, then opens the pull request. |

The plugin also has a hook that blocks:

- Claude attribution (`Co-Authored-By: Claude`, "Generated with Claude Code") in commits, issues, pull requests and releases
- force-pushes to `main` or `master`

Requirements: `git`, and `gh` or `glab` logged in for issues and pull requests. The hook needs Node.js.

## Development

Load the plugins from a clone, without installing them:

```bash
claude --plugin-dir ./plugins
```

Check a plugin and run the hook tests:

```bash
claude plugin validate plugins/ashetm-git
node --test plugins/ashetm-git/hooks/*.test.mjs
```

## License

[MIT](LICENSE)
