---
name: image
description: Write or change a Dockerfile in a project, then build, run and check the image locally. Use when the user asks to dockerize an app, change a Dockerfile, or build or test an image.
---

# Docker image

1. **Read first.** Reuse the existing `Dockerfile`, `.dockerignore` and `docker-compose.yml` if any. Check the app's build and start commands in `package.json`.
2. **Dockerfile.**
   - multi-stage: a build stage, then a small runtime stage (for example `node:<lts>-alpine`) with only the built output and production dependencies
   - pin the base image version, never `latest`
   - `npm ci`, not `npm install`
   - run as a non-root user (`USER node`)
   - no secrets in the image: no `.env`, `.npmrc` with tokens, or credentials in `COPY` or `ARG`; pass them at run time
3. **`.dockerignore`**: at least `node_modules`, `dist`, `.git`, `.env*`, `.npmrc`, `*.log`.
4. **Build**: `docker build -t <app>:dev .`. Report the image size (`docker image ls <app>:dev`).
5. **Run and check**: `docker run --rm -d -p <port>:<port> --name <app>-check <app>:dev`, then request the app (`curl -f http://localhost:<port>`) and read `docker logs <app>-check`. Stop it with `docker stop <app>-check`.
6. **Ask** before any `docker push`, `docker login`, or command that deletes images, volumes or containers the user did not create in this task (`docker system prune`, `docker rm`, `docker volume rm`).
7. Show the diff and wait for the user's approval before committing (see the `ashetm-git:commit` skill).
