# 002 Devcontainer Development Environment

## Status

Accepted

## Context

The project will start as a frontend-only Vite, React, and Tailwind app, but future versions are expected to add backend functionality. A consistent development environment will reduce host-specific setup differences as the project grows.

## Decision

Use a repository devcontainer as the supported development environment.

The initial devcontainer will use the official Microsoft Node.js devcontainer image with Node.js 22 for frontend development and expose the Vite development server port. Frontend dependencies are installed from `src/web/`.

## Consequences

- Developers can open the repository in a compatible editor or CLI and get a consistent Node.js/npm environment.
- Frontend commands should be run from `src/web/` and verified inside the devcontainer when practical.
- The devcontainer config becomes part of the project setup and should be updated when runtime requirements change.
- Host-only setup may still work, but it is not the primary development path.
- Future backend tooling can be added to the devcontainer without making the repository root a Node.js package.
