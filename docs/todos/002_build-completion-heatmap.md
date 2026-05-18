---
creation_date: 2026-05-18
resolution_date: 2026-05-18
status: completed
---

# Build Completion Heatmap

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

After CSV parsing, the app needs to visualize completed-task counts by day as a GitHub-style heatmap.

## Task

- Add utilities to group completed tasks by date.
- Generate the current calendar year day grid.
- Render the grid as a GitHub-style calendar heatmap.
- Add month labels, Monday-start weekday alignment, zero-count styling, and count-based intensity levels.
- Make each day cell interactive and accessible with date/count labels.
- Add focused tests for date range generation and count bucketing.

## Acceptance Criteria

- Each visible day cell represents one calendar date and its completed-task count.
- The default date range covers the current calendar year.
- Calendar weeks start on Monday.
- Days with zero completions are visually distinct from days with completions.
- Higher task counts produce stronger visual intensity.
- Heatmap utility tests cover range generation, grouping, and intensity bucketing.
