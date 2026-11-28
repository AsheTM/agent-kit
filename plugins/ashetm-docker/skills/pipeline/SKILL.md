---
name: pipeline
description: "Run the repository's CI pipeline locally in containers before pushing: install, lint, build, unit tests, e2e tests if any, then the image build and smoke test. Uses the CI config (GitHub Actions, GitLab CI, Bitbucket Pipelines) or the project scripts. Use when the user asks to run the pipeline or CI locally, or to check that CI will pass."
---

# Run the pipeline locally

Read-only on the code: the run may write build output and caches, never source changes. Stop at the first failure and report it.

## 1. Find the steps

In this order:

1. **CI config**: `.github/workflows/*.yml`, `.gitlab-ci.yml` or `bitbucket-pipelines.yml`. Take the jobs that run on a pull request, their image, their environment variables (names only: secrets stay out) and their commands.
2. **No CI**: the project scripts (`package.json` scripts, `Makefile`, `pyproject.toml`, `go test ./...`) for install, lint, build, unit and e2e tests.

Show the steps in one short list before running them.

## 2. Pick the runner

- GitHub Actions: `act pull_request` if `act` is installed (`act -l` lists the jobs; `-j <job>` runs one)
- GitLab CI: `gitlab-ci-local` if installed
- otherwise, each step in a container with the CI image, the repository mounted: `docker run --rm -v "$PWD:/app" -w /app <ci-image> sh -c "<command>"` (on Windows Git Bash, `-v "$(pwd -W):/app"`)

Steps that need a secret, a deploy or a paid service: skip them and say so. Never ask for a secret in the chat.

## 3. Run

1. **Install**: the CI command (`npm ci`, `pip install -r requirements.txt`, `go mod download`...).
2. **Lint**.
3. **Build**.
4. **Unit tests**.
5. **E2E tests**, if the project has them (Playwright, Cypress): with the CI's browser image (for Playwright, `mcr.microsoft.com/playwright:<version>` matching the project's version), against the app started as CI starts it.
6. **Image**, if the repository has a `Dockerfile`: build and smoke test it as in the `image` skill (steps 4 and 5).

## 4. Report

One line per step, in order:

```text
install     ok   41s
lint        ok   6s
build       ok   22s
unit        FAIL 3 failed: src/sum.test.ts > sum of an empty array
e2e         not run (after a failure)
image       not run
```

Then the first failure's output (the decisive lines only) and the likely cause. Fixing it is a separate task: use the matching skill (`fix`, for example) if the user asks.
