---
creation_date: 2026-05-18
resolution_date: 2026-05-18
status: completed
---

# Parse TickTick CSV

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

Decision: [Browser CSV Parser](../decisions/003_browser-csv-parser.md)

The app needs to import a TickTick CSV export locally in the browser and derive completed tasks grouped by completion date.

## Task

- Add browser-side CSV parsing with Papa Parse.
- Define frontend types for imported TickTick tasks and normalized completed tasks.
- Detect and skip TickTick backup metadata lines before the task table header.
- Support documented TickTick columns: `Title`, `Completed Time`, `Status`, `List Name`, `Tags`, and `Timezone`.
- Exclude rows without a usable completed date.
- Convert UTC completed timestamps such as `+0000` values into local frontend dates for heatmap grouping and display.
- Return structured parse results with completed tasks, skipped rows, and user-facing errors.
- Add focused tests for valid CSV, TickTick metadata preamble handling, malformed CSV, missing completion data, timezone conversion, and empty valid CSV.

## Acceptance Criteria

- Valid completed tasks are normalized into task records with a stable local `YYYY-MM-DD` completion date.
- Tasks without completed dates are excluded from completion counts.
- Unsupported or malformed CSV input returns an actionable error state.
- Empty valid CSV input returns an empty completed-task set without throwing.
- Parsing tests cover the main success and failure cases.
