---
name: audit
description: "Audit an npm package project, read-only: package.json and exports, types, what gets published, dependencies and vulnerabilities, build, tests, docs and CI. Ranked report, then optional issues for the findings. Use when the user asks to audit, review or check the health of a package or library before a release."
---

# Audit a package

Read-only: change no file, install nothing in the project. Temporary tools run with `npx` (or `pnpm dlx`, `yarn dlx`, `bunx`).

## 1. Setup

Follow the `setup` skill. In a monorepo, ask which package, or audit each.

## 2. Checks

Run what exists; skip the rest and say so.

1. **package.json**: `name`, `version`, `description`, `license`, `repository`, `keywords`, `engines`, `sideEffects`, `type`; `main` / `module` / `types` agree with `exports`; no `dependencies` that should be `peerDependencies` (frameworks), optional peers in `peerDependenciesMeta`.
2. **Build**: run the build. It must pass without warnings that matter.
3. **Exports and types** on `<dir>`: `npx publint <dir>` and `npx @arethetypeswrong/cli --pack <dir>` (ESM, CommonJS, `node16`, `bundler`).
4. **What gets published**: `npm pack --dry-run` in `<dir>`. No source maps or tests unless wanted, no `.env`, `.npmrc`, secrets or large files; report the size.
5. **Dependencies**:
   - vulnerabilities: `npm audit --omit=dev` (or `pnpm audit --prod`, `yarn npm audit`)
   - outdated: `npm outdated`
   - unused or missing: `npx knip` if it fits the repository
   - peer ranges cover the framework majors the README claims
6. **Tests and lint**: run them once. Note what is not tested (public API without a test, no test for ESM / CommonJS or server rendering when the package supports it), and coverage if the runner gives it.
7. **Docs**: README has install, a usage example per entry point, the supported versions; CHANGELOG is up to date with the last tags (`git tag --list --sort=-creatordate | head`); LICENSE file exists.
8. **Release health**: the version on npm (`npm view <package> dist-tags`) matches the last tag; no unpublished breaking change without a major bump.
9. **CI**: runs build, lint and tests on pull requests; Node versions match `engines`.

## 3. Report

One section per severity, most severe first, and inside each, the findings grouped by type. Leave out empty sections. One line per finding, with an ID, the file and the fix.

Severities:

- **critical**: breaks users now or leaks something (a published secret, a vulnerability in a prod dependency with a known exploit, an import that fails)
- **high**: breaks some users or setups (wrong types for CommonJS, a peer range that excludes a supported version, a failing build or test)
- **medium**: works, but costs users (large package, missing `sideEffects`, outdated major dependency)
- **low**: polish (README gaps, missing keywords)

Types: **security**, **bug**, **improvement**, **docs**, **maintenance** (dependencies, CI, tooling).

```text
## Critical
### security
C1  pack: .npmrc with a token is published (npm pack --dry-run). Add it to .npmignore, revoke the token.

## High
### bug
H1  exports: "./testing" has no types for CommonJS (attw: NoResolution). Add "types" to the require condition.
### security
H2  npm audit: 1 high in <dep>@<version> (prod). Upgrade to <version>.

## Medium
### improvement
M1  pack: 2.1 MB, includes *.map and src/. Add "files" to package.json.

## Low
### docs
L1  README: no example for the "./signals" entry point.
```

End with a count per severity and type (for example `1 critical, 2 high, 1 medium, 1 low`), then what was skipped and why.

## 4. Issues, only if the user wants

Ask: create issues for the findings? If yes, the user picks which (by ID, by severity, or by type), then create them with the `ashetm-git:issue` skill, with labels from the existing ones that match the type and severity (for example `bug`, `security`, `enhancement`, `documentation`, `priority: high`), optionally in a milestone (then the `ashetm-git:milestone` skill can work through them, most severe first).
