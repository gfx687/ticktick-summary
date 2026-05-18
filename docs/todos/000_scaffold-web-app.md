---
creation_date: 2026-05-18
resolution_date: null
status: backlog
---

# Scaffold Web App

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

Decision: [Frontend Source Layout](../decisions/001_frontend-source-layout.md)

The first version needs a Vite, React, and Tailwind single-page app with frontend source code under `src/web/`.

## Task

- Add Vite, React, TypeScript, and Tailwind project setup.
- Configure the Vite entry point to use `src/web/main.tsx`.
- Create the initial `src/web/` folder structure.
- Add baseline app shell styling for the import, heatmap, and task-detail regions.
- Add npm scripts for development, build, lint, and preview where practical.

## Acceptance Criteria

- `npm run dev` starts the client app locally.
- `npm run build` produces a production build.
- The app renders from `src/web/main.tsx`.
- Tailwind styles are applied.
- No backend or SSR framework is introduced.
