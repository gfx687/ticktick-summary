---
creation_date: 2026-05-18
resolution_date: null
status: backlog
---

# Build Completion Heatmap

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

After CSV parsing, the app needs to visualize completed-task counts by day as a GitHub-style heatmap.

## Task

- Add utilities to group completed tasks by date.
- Generate the latest 12-month day grid represented by the imported data.
- Render the grid as a GitHub-style calendar heatmap.
- Add month labels, weekday alignment, zero-count styling, and count-based intensity levels.
- Make each day cell interactive and accessible with date/count labels.
- Add focused tests for date range generation and count bucketing.

## Acceptance Criteria

- Each visible day cell represents one calendar date and its completed-task count.
- The default date range covers the latest 12 months represented by imported data.
- Days with zero completions are visually distinct from days with completions.
- Higher task counts produce stronger visual intensity.
- Heatmap utility tests cover range generation, grouping, and intensity bucketing.
