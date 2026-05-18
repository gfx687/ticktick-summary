---
creation_date: 2026-05-18
resolution_date: 2026-05-18
status: completed
---

# Filter by Lists

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

Imported TickTick tasks include `List Name` metadata. Users may want to focus the heatmap and daily details on one or more lists instead of the full export.

## Task

- Derive the available list names from imported completed tasks.
- Add a list filter control after import.
- Support selecting all lists, one list, or multiple lists.
- Apply the selected list filter to heatmap counts and day details.
- Preserve a clear empty state when the active filter has no matching completed tasks.

## Acceptance Criteria

- After import, the UI shows available TickTick lists when list metadata exists.
- Selecting list filters updates heatmap counts.
- Selecting list filters updates selected-day task details.
- Tasks without list metadata are handled cleanly.
- Clearing the filter returns to the full imported task set.
