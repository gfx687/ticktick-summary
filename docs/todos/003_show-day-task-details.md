---
creation_date: 2026-05-18
resolution_date: 2026-05-18
status: completed
---

# Show Day Task Details

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

Users need to click a heatmap day and inspect the specific tasks completed on that date.

## Task

- Add selected-day state to the web app.
- Visually indicate the selected heatmap day.
- Render the selected date, completed-task count, and task list.
- Show task title and any available project/list or tag metadata.
- Show an empty-state message when the selected day has zero completed tasks.

## Acceptance Criteria

- Clicking a day selects it.
- The selected day is visually distinct from other days.
- Clicking a day with tasks shows the correct task list for that date.
- Clicking a day without tasks shows the selected date and a zero-task empty state.
- Task metadata is shown when available and omitted cleanly when absent.
