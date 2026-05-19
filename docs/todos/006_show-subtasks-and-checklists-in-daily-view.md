---
creation_date: 2026-05-18
resolution_date: 2026-05-19
status: completed
---

# Show Subtasks and Checklists in Daily View

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

TickTick backup CSV exports represent true subtasks with `taskId` and `parentId`. Checklist items are different: they are embedded in the parent row's `Content` field when `Kind` is `CHECKLIST`.

The current daily view shows every completed task row flat, so completed subtasks appear at the same visual level as their parent task. Per [Ignore Checklist Items in Daily View](../decisions/004_ignore-checklist-items-in-daily-view.md), checklist content is ignored.

## Task

- Parse and retain `taskId`, `parentId`, and `Kind` fields from TickTick CSV rows.
- Build parent-child relationships for true subtasks using `parentId`.
- Render true subtasks under or visually associated with their parent task in the daily view.
- Ignore checklist content in daily details.
- Handle missing parent rows cleanly when a subtask references a parent that is not present in the parsed export.

## Acceptance Criteria

- True subtasks are visibly associated with their parent task in daily details.
- Checklist items are not shown in daily details.
- Daily details remain readable when a day contains a mix of standalone tasks, parent tasks, subtasks, and checklist tasks.
- Missing parent metadata does not break rendering.

## Decisions

- Completed task rows still drive heatmap intensity independently, including true subtasks.
- Checklist content is not rendered and does not change heatmap counts independently.
- True subtasks remain separate completed-task rows and are visually indented in daily details using tree-style prefixes.
