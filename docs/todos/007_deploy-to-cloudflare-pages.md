---
creation_date: 2026-05-18
resolution_date: null
status: backlog
---

# Deploy to Cloudflare Pages

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

The app builds to static Vite assets and does not need a backend. Cloudflare Pages is a simple deployment target for the frontend with Git-based deploys and static asset hosting.

## Task

- Configure a Cloudflare Pages project for the frontend.
- Use `src/web` as the project root.
- Use `npm run build` as the build command.
- Use `dist` as the build output directory.
- Document the Cloudflare Pages deployment settings in `README.md`.
- Verify a deployed preview or production URL serves the app.

## Acceptance Criteria

- Cloudflare Pages builds the app successfully from the repository.
- The deployed app can import a CSV and render the heatmap fully in-browser.
- `.tempfiles/` backup data is not deployed.
- README documents the Cloudflare Pages workflow and settings.
- Existing `npm run test`, `npm run lint`, and `npm run build` checks still pass.
