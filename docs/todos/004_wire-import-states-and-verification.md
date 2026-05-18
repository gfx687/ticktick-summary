---
creation_date: 2026-05-18
resolution_date: 2026-05-18
status: completed
---

# Wire Import States and Verification

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

The app needs to support the core v1 import workflow: import CSV, parse locally, visualize completions, and recover from errors.

Detailed per-day task lists are tracked separately in [Show Day Task Details](003_show-day-task-details.md).

## Task

- Implement the import empty state.
- Wire file input or drag-and-drop CSV import into parsing.
- Show loading, success, empty-data, and parse-error UI states.
- Add a small anonymized sample CSV fixture for manual and automated verification.
- Use real backups from ignored `.tempfiles/` only for local manual checks, not committed fixtures.
- Verify the import and heatmap acceptance criteria end to end.
- Update README with local development and CSV import expectations.

## Acceptance Criteria

- Before import, the app presents a clear CSV import flow.
- While parsing, the app shows a processing state.
- Parse errors are visible and allow importing another file.
- Valid imports display summary information and populate the heatmap.
- Real backup files are not committed to the repository.
- README documents how to run the app and what CSV fields v1 expects.
- The implementation is verified with the available automated checks and at least one manual sample CSV import.
