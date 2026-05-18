# 001 Frontend Source Layout

## Status

Accepted

## Context

The first version is a browser-only Vite, React, and Tailwind app for importing a TickTick CSV export and displaying completed tasks as a heatmap. Future versions are expected to add backend functionality.

Using the default Vite root-level `src/` layout would be simple for v1, but it would make the later introduction of backend and shared code less explicit.

## Decision

Store frontend source code under `src/web/`.

Use this initial layout:

```text
src/
  web/
    App.tsx
    main.tsx
    components/
    lib/
    types/
```

Reserve these future top-level source folders:

```text
src/
  server/
  shared/
```

Only move code into `src/shared/` after both frontend and backend code need the same module.

## Consequences

- The frontend code has an explicit boundary from the start.
- Future backend work can be added without moving the v1 app.
- Vite configuration must point at `src/web/main.tsx`.
- Shared code should not be introduced prematurely.
