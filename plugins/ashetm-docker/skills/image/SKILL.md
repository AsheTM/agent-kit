---
name: image
description: "Write or change a Dockerfile for any stack (Node, Python, Go, Java, .NET, static sites), then build, run, check and scan the image locally. Use when the user asks to dockerize an app, change a Dockerfile, or build or test an image."
---

# Docker image

## 1. Detect

- **Engine**: `docker info` (the daemon must run). If Docker is missing and `podman` exists, use `podman` with the same commands. Stop and tell the user if neither runs.
- **Existing files**: reuse the `Dockerfile`, `.dockerignore`, `compose.yaml` / `docker-compose.yml` if any. Change them, do not start over.
- **Stack**, from the files at the root:

| Files | Build stage | Runtime stage |
| --- | --- | --- |
| `package.json` + lockfile | `node:<lts>-slim`, `npm ci` (or `pnpm install --frozen-lockfile`, `yarn install --immutable`), the build script | `node:<lts>-slim` with the built output and production dependencies only, `USER node` |
| `package.json`, static output (Vite, Angular, React without a server) | same as above | `nginx:<version>-alpine` serving the build folder |
| `requirements.txt`, `pyproject.toml` | `python:<version>-slim`, `pip install --no-cache-dir` into a virtualenv | `python:<version>-slim` with the virtualenv, a non-root user |
| `go.mod` | `golang:<version>`, `CGO_ENABLED=0 go build` | `gcr.io/distroless/static` or `alpine`, the binary only |
| `pom.xml`, `build.gradle` | `maven` / `gradle` with the JDK version of the project | `eclipse-temurin:<version>-jre` |
| `*.csproj` | `mcr.microsoft.com/dotnet/sdk:<version>`, `dotnet publish` | `mcr.microsoft.com/dotnet/aspnet:<version>` |

- **Port**: from the app config or code (`PORT`, `listen(...)`, `server.port`, `ASPNETCORE_URLS`), else the framework default. Ask if unclear.
- **Native modules** (Node `node-gyp`, `sharp`, `bcrypt`; Python wheels with C code): use `-slim` (glibc), not `alpine` (musl).

## 2. Dockerfile

- multi-stage: a build stage, then a small runtime stage with only what runs
- pin the base image versions (`node:22.11-slim`), never `latest`
- copy the lockfile and install dependencies before copying the source, so the layer is cached
- run as a non-root user
- `EXPOSE <port>` and a `HEALTHCHECK` that requests the app (`curl -f` or `wget -q --spider` on a health or home route; with no shell in distroless, skip it and say so)
- no secrets in the image: no `.env`, `.npmrc` / `pip.conf` with tokens, no credentials in `COPY`, `ARG` or `ENV`. A private registry at build time uses a BuildKit secret: `RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci`, built with `docker build --secret id=npmrc,src=$HOME/.npmrc`.

## 3. `.dockerignore`

At least `.git`, `.env*`, `*.log`, the dependency and build folders of the stack (`node_modules`, `dist`, `.venv`, `__pycache__`, `bin`, `obj`, `target`), and the registry config files (`.npmrc`, `pip.conf`).

## 4. Build

`docker build -t <app>:dev .`. Report the image size: `docker image ls <app>:dev`.

## 5. Run and check

1. `docker run --rm -d -p <port>:<port> --name <app>-check <app>:dev`
2. Wait for the health check (`docker inspect --format '{{.State.Health.Status}}' <app>-check` until `healthy`, at most a minute), then `curl -f http://localhost:<port>`.
3. Read `docker logs <app>-check`: no errors, no secrets printed.
4. `docker stop <app>-check`.

## 6. Scan

`docker scout cves <app>:dev` if Docker Scout is available, else `trivy image <app>:dev` if installed, else say it was skipped. Report the critical and high findings with the fix (usually a newer base image).

## 7. Rules

- Ask before any `docker push`, `docker login`, or command that deletes images, volumes or containers the user did not create in this task (`docker system prune`, `docker rm`, `docker volume rm`).
- Commit with the `ashetm-git:commit` skill.
