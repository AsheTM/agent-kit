# agent-kit

Claude Code plugins for the day-to-day work on git repositories, published as the `ashetm` marketplace.

The plugins share the same rules:

- **Ask first.** Claude shows the plan, the issue or the pull request and waits for your OK before acting. Long runs (a milestone, a release) ask once, at the start.
- **Fit the repository.** Git flow or trunk-based, `main` or `master`, GitHub, GitLab or Bitbucket: the skills detect what the repository uses and follow it.
- **No Claude attribution** in commits, issues, pull requests or releases, enforced by a hook.
- **Never destructive on their own.** No force-push to `main` or `master`, no merge unless you ask.

## Install

Add the marketplace once in Claude Code, then install the plugins you want:

```text
/plugin marketplace add AsheTM/agent-kit
/plugin install ashetm-git@ashetm
```

## Plugins

| Plugin | What it does |
| --- | --- |
| [ashetm-git](plugins/ashetm-git/README.md) | Branches, commits, issues, pull requests and whole milestones on GitHub, GitLab or Bitbucket, with a hook that blocks Claude attribution and force-pushes to `main` or `master`. |

## Development

Load the plugins from a clone, without installing them:

```bash
claude --plugin-dir ./plugins
```

Check the marketplace and a plugin:

```bash
claude plugin validate .
claude plugin validate plugins/ashetm-git
```

Each plugin's README lists its own tests.

## License

[MIT](LICENSE)
