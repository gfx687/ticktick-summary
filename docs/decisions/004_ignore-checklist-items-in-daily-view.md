# 004 Ignore Checklist Items in Daily View

## Status

Accepted

## Context

TickTick CSV backups represent true subtasks as separate task rows linked by `taskId` and `parentId`. Checklist items are different: they are embedded inside a task's `Content` field and do not carry separate task metadata such as completion timestamps, list metadata, or parent-child IDs.

Daily details are meant to show completed task history. Showing checklist items alongside real subtasks makes low-signal task content look like completed task structure.

## Decision

Do not render TickTick checklist items in the daily view.

Only true subtasks represented by separate CSV rows should appear as separate entries. Checklist content remains ignored for daily details; if an item is important enough to appear in the summary, it should be modeled as a TickTick subtask.

## Consequences

- Daily details stay focused on completed task rows rather than task body content.
- Checklist items do not affect heatmap counts or daily task lists.
- The app still preserves real subtask hierarchy via `taskId` and `parentId`.
