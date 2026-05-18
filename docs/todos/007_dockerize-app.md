---
creation_date: 2026-05-18
resolution_date: null
status: backlog
---

# Dockerize App

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

The app is currently developed through the devcontainer and Vite tooling. A production Docker image would make it easier to run or deploy the static frontend consistently outside the devcontainer.

## Task

- Add a production Dockerfile for the Vite frontend.
- Build the static app from `src/web/`.
- Serve the built assets with a lightweight static web server.
- Add a `.dockerignore` that excludes dependencies, build output, local backups, and editor files.
- Document image build and run commands in `README.md`.
- Verify the container serves the app locally.

## Acceptance Criteria

- `docker build` creates a production image without requiring local `node_modules`.
- Running the image serves the built app over HTTP.
- The image does not include `.tempfiles/` backup data.
- README documents the Docker workflow.
- Existing `npm run test`, `npm run lint`, and `npm run build` checks still pass.
