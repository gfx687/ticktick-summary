# Decisions

Decision records capture important technical choices and the reasoning behind them.

## Conventions

- Store decision records in `docs/decisions/`.
- Use the filename format `NNN_short-title.md`, starting at `001`.
- Create a decision record only for choices that will matter later.
- Do not record small implementation details that are obvious from the code.
- Treat decision records as append-only history: do not edit or remove existing decisions.
- If a new decision retires an old one, add a new record and mark the old one as superseded only if that status was already part of the record's lifecycle; keep the old record for historical context.

## Decision Format

```md
# NNN Short Title

## Status

Proposed | Accepted | Superseded

## Context

## Decision

## Consequences
```

## Entries

| File | Decision | Status |
| ---- | -------- | ------ |
| [001_frontend-source-layout.md](001_frontend-source-layout.md) | Frontend Source Layout | Accepted |
| [002_devcontainer-development-environment.md](002_devcontainer-development-environment.md) | Devcontainer Development Environment | Accepted |
| [003_browser-csv-parser.md](003_browser-csv-parser.md) | Browser CSV Parser | Accepted |
| [004_ignore-checklist-items-in-daily-view.md](004_ignore-checklist-items-in-daily-view.md) | Ignore Checklist Items in Daily View | Accepted |
| [005_exclude-tags-from-daily-view.md](005_exclude-tags-from-daily-view.md) | Exclude Tags From Daily View | Accepted |
