---
name: upgrade
description: "Support a new major version of a framework or dependency in an npm package (for example Angular 20 to 21): upgrade the workspace, widen or move the peer range, fix what breaks, verify on the old and new majors, document, commit. Use when the user asks to upgrade, support or migrate a package to a new major of its framework or of a dependency."
---

# Upgrade to a new major

1. **Setup** with the `setup` skill.
2. **Plan**, the only approval. Read the dependency's official migration guide or changelog for the new major, then show:
   - what changes for this package (removed or renamed APIs it uses, new minimum Node.js or TypeScript)
   - the peer range: **widen** (`^20.0.0 || ^21.0.0`, a minor of the package) or **move** (`^21.0.0`, drops the old major: a major of the package, required when the package version follows the framework major, as `@ashetm/ng-ether@20` does with Angular 20)
   - the branch, with the `ashetm-git:branch` skill: `feat/<package>@v<new major>` when the package major follows, else `chore/<package>@vNN`

   Wait for the user's OK.
3. **Upgrade the workspace** with the framework's migration tool if it has one (`npx ng update @angular/core@21 @angular/cli@21`), else `<pm> install <dependency>@<major>` with the same `-D` / peer placement as before. Upgrade the related packages together (for example `@angular/*`, `zone.js`, `typescript` in the range the framework asks).
4. **Peer range** in the package's `package.json`, as planned. Also `engines.node` if the new major needs a newer Node.js.
5. **Fix** the build, tests and lint, with the commands of the `setup` skill. Replace deprecated APIs the guide lists, even if they still work. For a widened range, the code must work on both majors: no API that only the new one has, unless guarded.
6. **Verify** with the `verify-app` skill: an app on the old major (if still supported) and one on the new major.
7. **Document**, without asking: the supported versions in the README, the change log entry the repository uses (`Support <dependency> <major>`, and `BREAKING CHANGE: drop <dependency> <old major>` when moved).
8. **Commit** with the `ashetm-git:commit` skill, without its approval step: `chore(<pkg>): Upgrade <dependency> to <major>` for the workspace, `feat(<pkg>): Support <dependency> <major>` for the package (`feat(<pkg>)!:` with a `BREAKING CHANGE:` footer when the old major is dropped). List the commits at the end.

Then the `release` skill can prepare the version.
