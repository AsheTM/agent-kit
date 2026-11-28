# ashetm-docker

Docker skills for Claude Code: write a Dockerfile for any stack and check the image, and run the repository's CI pipeline locally in containers before pushing.

## Install

```text
/plugin marketplace add AsheTM/agent-kit
/plugin install ashetm-docker@ashetm
```

It installs [`ashetm-git`](../ashetm-git/README.md) too, for the commits.

## Skills

Claude uses a skill when your request matches it, or you call it with `/ashetm-docker:<skill>`.

| Skill | What it does |
| --- | --- |
| `image` | Detects the stack (Node, Python, Go, Java, .NET, static sites) and writes or changes a multi-stage Dockerfile and `.dockerignore`: pinned base images, non-root user, health check, no secrets (BuildKit secrets for private registries). Builds, runs, checks and scans the image. |
| `pipeline` | Runs the CI pipeline locally (GitHub Actions with `act`, GitLab CI with `gitlab-ci-local`, or each step in the CI image): install, lint, build, unit tests, e2e tests, image. Stops at the first failure and reports each step. |

Claude asks before `docker push`, `docker login`, and before deleting images, volumes or containers it did not create.

## Requirements

- Docker (or Podman) running
- optional: `act`, `gitlab-ci-local`, Docker Scout or `trivy`
