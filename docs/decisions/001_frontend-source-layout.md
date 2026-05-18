# 001 Frontend Source Layout

## Status

Accepted

## Context

The first version is a browser-only Vite, React, and Tailwind app for importing a TickTick CSV export and displaying completed tasks as a heatmap. Future versions are expected to add backend functionality, and that backend may not use Node.js.

Using the default Vite root-level package layout would be simple for v1, but it would make the repository root look like a Node.js project even if future backend code uses a different stack.

## Decision

Store the frontend package under `src/web/`.

Use this initial layout:

```text
src/
  web/
    package.json
    index.html
    vite.config.ts
    tsconfig.json
    tailwind.config.js
    src/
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

- The frontend package has an explicit boundary from the start.
- Future backend work can be added without moving the v1 app.
- Frontend commands must be run from `src/web/`.
- Shared code should not be introduced prematurely.
