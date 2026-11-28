# ashetm-npm-package

Skills for maintaining npm packages with Claude Code: audit the package, add features and fix bugs with tests, support new framework majors, prepare the release and publish it. Works with npm, pnpm, yarn or bun, single packages or monorepos, and the release tools the repository already uses.

## Install

```text
/plugin marketplace add AsheTM/agent-kit
/plugin install ashetm-npm-package@ashetm
```

It installs [`ashetm-git`](../ashetm-git/README.md) too: the skills use it for branches, commits, issues and pull requests.

## Skills

Claude uses a skill when your request matches it, or you call it with `/ashetm-npm-package:<skill>`.

| Skill | What it does |
| --- | --- |
| `setup` | Detects how the project is built, tested and released: package manager, monorepo or not, build tool and output folder, test runners, framework, module format, registry, release tool, changelog and tag format. The other skills start with it. |
| `audit` | Read-only health check: `package.json` and `exports`, types (`publint`, `@arethetypeswrong/cli`), what gets published, vulnerabilities, outdated dependencies, tests, docs and CI. Report by severity and type, then issues if you want them. |
| `feature` | Proposes the public API and its semver impact, then branch, code, tests, README, changelog and commits. |
| `fix` | Writes a test that fails on the old code, proves the fix with it, then README note, changelog and commits. |
| `upgrade` | Supports a new major of the framework or a dependency (for example Angular 20 to 21): migration, peer range, fixes, checks on the old and new majors. |
| `release` | Picks the semver version from the commits, bumps the version, changelog and lockfile, runs the checks, opens the release pull request, and stops. |
| `publish` | After the merge: tag, GitHub or GitLab release with notes, build, check what gets published, then hands `npm publish` to you. |
| `verify-app` | Installs the built package in a real app of its framework (Angular, React, Next.js, Vue, Nuxt, Svelte, Solid, NestJS, Express, Node), builds and tests it, across module formats and versions when needed. |

`npm publish` is always yours to run: Claude never publishes.

## Requirements

- Node.js and the package manager of the project
- the requirements of [`ashetm-git`](../ashetm-git/README.md) for issues and pull requests
