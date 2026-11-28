---
name: setup
description: "Detect how an npm package project is built, tested and released: package manager, monorepo or not, build tool and output folder, test runners, framework, module format, registry, release tooling, changelog and tag format. Used by the audit, feature, fix, release, publish, upgrade and verify-app skills before they run anything."
---

# Setup

Read the files, run nothing that changes the project. Say the result in one short block, and reuse it for the rest of the conversation.

| What | Where to look |
| --- | --- |
| package manager | lockfile (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lock`) or the `packageManager` field. Then use it everywhere: `<pm> install`, `<pm> run <script>`, `npx` / `pnpm dlx` / `yarn dlx` / `bunx` |
| layout | one package, or a monorepo: `workspaces`, `pnpm-workspace.yaml`, `nx.json`, `turbo.json`, `lerna.json`. In a monorepo, ask which package if the user did not say |
| package | its folder `<pkg>` and npm name `<package>` (`name` in its `package.json`) |
| build | the `build` script and its tool (`tsup`, `vite`, `tsc`, `rollup`, `unbuild`, `ng-packagr`, `nx build`), and the folder that gets published `<dir>` (`publishConfig.directory`, the tool's output, or the package folder) |
| tests | unit runner (`vitest`, `jest`, `karma`, `node --test`, `ng test`), e2e if any (`playwright`, `cypress`), the lint script |
| framework | main peer dependency (Angular, React, Vue, Svelte, Solid, Nest, none) and its supported majors (the peer range) |
| module format | `type`, `exports` conditions (`import`, `require`, `types`), `main` / `module` / `types` |
| registry | `publishConfig.registry` and `.npmrc` (registry URL only: never print a token) |
| release tooling | changesets (`.changeset/`), release-please (`release-please-config.json`), semantic-release (`.releaserc*` or in `package.json`), Nx release (`nx.json` `release`), or none |
| changelog | `CHANGELOG.md` per package or at the root, and its format (copy the last entry) |
| versions and tags | the current version, the tag format from `git tag --list --sort=-creatordate \| head` (`v1.2.0`, `<package>@1.2.0`, `<package>@v1.2.0`), the workspace version if the root has one |
| CI | `.github/workflows`, `.gitlab-ci.yml`, `bitbucket-pipelines.yml`: the commands it runs |

If a release tool is set up, the other skills follow it instead of doing its work by hand.
