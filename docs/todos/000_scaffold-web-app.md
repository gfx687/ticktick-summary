---
creation_date: 2026-05-18
resolution_date: 2026-05-18
status: completed
---

# Scaffold Web App

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

Decision: [Frontend Source Layout](../decisions/001_frontend-source-layout.md)

Decision: [Devcontainer Development Environment](../decisions/002_devcontainer-development-environment.md)

The first version needs a Vite, React, and Tailwind single-page app with the frontend package under `src/web/`.

## Task

- Add Vite, React, TypeScript, and Tailwind project setup.
- Add a devcontainer for the supported development environment.
- Configure the Vite entry point inside `src/web/`.
- Create the initial `src/web/` package and source folder structure.
- Add baseline app shell styling for the import, heatmap, and task-detail regions.
- Add npm scripts for development, build, lint, and preview where practical.

## Acceptance Criteria

- `npm run dev` starts the client app from `src/web/`.
- The repository can be opened in a devcontainer with Node.js/npm available.
- The Vite dev server port is forwarded from the devcontainer.
- `npm run build` produces a production build from `src/web/`.
- The app renders from `src/web/src/main.tsx`.
- Tailwind styles are applied.
- No backend or SSR framework is introduced.
