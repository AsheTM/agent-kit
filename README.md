# agent-kit

Claude Code plugins for the day-to-day work on git repositories, npm packages and Docker images, published as the `ashetm` marketplace.

The plugins share the same rules:

- **Ask first.** Claude shows the plan, the issue or the pull request and waits for your OK before acting. Long runs (a milestone, a release) ask once, at the start.
- **Fit the repository.** Git flow or trunk-based, `main` or `master`, GitHub, GitLab or Bitbucket: the skills detect what the repository uses and follow it.
- **Clean messages.** Commits, issues, pull requests and releases describe the change only, with no tool trailers or "generated with" lines, checked by a hook.
- **Never destructive on their own.** No force-push to `main` or `master`, no merge unless you ask.

## Plugins

Each plugin's README explains how to install and use it.

| Plugin | What it does |
| --- | --- |
| [ashetm-git](plugins/ashetm-git/README.md) | Branches, commits, issues, pull requests and whole milestones on GitHub, GitLab or Bitbucket, with a hook that keeps messages clean and blocks force-pushes to `main` or `master`. |
| [ashetm-npm-package](plugins/ashetm-npm-package/README.md) | Audit, features, fixes, framework upgrades, releases and publishing for npm packages, with any package manager or release tool. Uses ashetm-git. |
| [ashetm-docker](plugins/ashetm-docker/README.md) | Dockerfiles for any stack with build, run, health check and scan, and the CI pipeline run locally in containers before pushing. Uses ashetm-git. |

## Development

Load the plugins from a clone, without installing them:

```bash
claude --plugin-dir ./plugins
```

Each plugin's README lists its own tests.

## License

[MIT](LICENSE)
