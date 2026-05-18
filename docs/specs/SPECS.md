# Specs

Feature specs describe what should be built and why. They are the source of truth before implementation work starts.

## Conventions

- Store feature specs in `docs/specs/`.
- Use the filename format `NNN_feature-name.md`, starting at `000`.
- Keep specs focused on product behavior and acceptance criteria.
- Put implementation tasks in `docs/todos/TODO.md`, not inside the spec.
- Record major technical choices in `docs/decisions/DECISIONS.md`.
- Use one of these statuses: `backlog`, `in_progress`, `completed`, `icebox`.

## Spec Format

```md
---
creation_date: YYYY-MM-DD
status: backlog
---

# Feature Name

## Problem

## Goals

## Non-Goals

## Requirements

## Acceptance Criteria

## Open Questions
```

## Entries

| File | Feature | Status |
| ---- | ------- | ------ |
| [000_ticktick-csv-heatmap.md](000_ticktick-csv-heatmap.md) | TickTick CSV Completion Heatmap | in_progress |
