---
creation_date: 2026-05-18
resolution_date: null
status: backlog
---

# Parse TickTick CSV

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

The app needs to import a TickTick CSV export locally in the browser and derive completed tasks grouped by completion date.

## Task

- Add browser-side CSV parsing.
- Define frontend types for imported TickTick tasks and normalized completed tasks.
- Support documented column aliases for task title, completed date, project/list, and tags.
- Exclude rows without a usable completed date.
- Return structured parse results with completed tasks, skipped rows, and user-facing errors.
- Add focused tests for valid CSV, malformed CSV, missing completion data, and empty valid CSV.

## Acceptance Criteria

- Valid completed tasks are normalized into task records with a stable `YYYY-MM-DD` completion date.
- Tasks without completed dates are excluded from completion counts.
- Unsupported or malformed CSV input returns an actionable error state.
- Empty valid CSV input returns an empty completed-task set without throwing.
- Parsing tests cover the main success and failure cases.
