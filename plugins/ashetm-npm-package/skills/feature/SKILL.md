---
name: feature
description: "Add a feature to an npm package: propose the public API and its semver impact first, then issue, branch, code, tests, README, CHANGELOG and commits (with the ashetm-git skills). Use when the user asks for a new function, option, entry point or behaviour in a package. Also used by the ashetm-git milestone skill for each feature issue."
---

# Add a feature

1. **Setup** with the `setup` skill.
2. **Propose the API** before writing code: names, signatures, options and defaults, a short usage example, following the package's naming (for ng-ether: `ether` prefix, camelCase, `inject*()` for signals). Say the **semver impact**: only additions is a minor; any change to an existing signature, default or behaviour is a major (breaking), with what users must change. Wait for the user's OK (inside a `milestone` run, the plan approval covers it).
3. **Issue** with the `ashetm-git:issue` skill, unless it exists: a feature label from the existing ones, title `[<pkg>] <feature>` in a monorepo, the agreed API in the body.
4. **Branch** with the `ashetm-git:branch` skill: the branch of the coming version (`<type>/<package>@vNN`) if it exists, otherwise a new `feat/<package>@vNN`. Ask the user for `NN` if it is unclear. Inside a `milestone` run, the milestone skill gives the branch.
5. **Code.** Reuse what the package has. Public surface:
   - a new entry point: a subpath in `exports` (with `types`, `import`, `require` as the package does), and the build tool's entry list (for `ng-packagr`: a secondary entry point with its `ng-package.json` and `src/index.ts`)
   - a new optional dependency: in `peerDependencies`, with `peerDependenciesMeta` `optional: true`
6. **Tests**, with the package's runner and helpers, for:
   - the main behaviour and each option, with its default value
   - the error and edge cases (invalid input, empty values, a rejected or failed call)
   - every environment the package supports where the feature could behave differently: server render without browser APIs (`window`, `document`), Node.js, ESM and CommonJS
   - the package's own special cases (for ng-ether: no wallet connected)
7. **Document**, without asking: a README section with an example, and the change log entry the repository uses (a line in `CHANGELOG.md` under the coming version, in its format, or a changeset with `npx changeset` and the semver impact of step 2).
8. **Check**: tests, lint and build, with the commands of the `setup` skill.
9. **Commit** with the `ashetm-git:commit` skill, without its approval step: one or more commits as the work goes, only the files of this feature, `feat(<pkg>): <Capitalized subject>` style, `Closes #N` in the last one. A breaking change gets `!` (`feat(<pkg>)!: ...`) and a `BREAKING CHANGE:` footer. At the end, list the commits (`git log --oneline <base>..HEAD`); the user may ask to rewrite them (see "Rewrite the branch history" in the `ashetm-git:commit` skill).
