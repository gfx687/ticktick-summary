---
creation_date: 2026-05-18
resolution_date: null
status: backlog
---

# Show Subtasks and Checklists in Daily View

## Context

Spec: [TickTick CSV Completion Heatmap](../specs/000_ticktick-csv-heatmap.md)

TickTick backup CSV exports represent true subtasks with `taskId` and `parentId`. Checklist items are different: they are embedded in the parent row's `Content` field when `Kind` is `CHECKLIST`.

The current daily view shows every completed task row flat, so completed subtasks appear at the same visual level as their parent task and checklist content is not interpreted.

## Task

- Parse and retain `taskId`, `parentId`, `Kind`, and `Content` fields from TickTick CSV rows.
- Build parent-child relationships for true subtasks using `parentId`.
- Render true subtasks under or visually associated with their parent task in the daily view.
- Parse checklist content enough to show checked and unchecked checklist items for checklist tasks.
- Keep checklist items visually distinct from true subtasks.
- Handle missing parent rows cleanly when a subtask references a parent that is not present in the parsed export.

## Acceptance Criteria

- True subtasks are visibly associated with their parent task in daily details.
- Checklist items are shown as checklist items, not as true subtasks.
- Daily details remain readable when a day contains a mix of standalone tasks, parent tasks, subtasks, and checklist tasks.
- Missing parent metadata does not break rendering.

## Open Questions

- Should true subtasks affect heatmap intensity independently, or should a completed parent plus completed subtasks collapse into one count?
- Should checked checklist items affect heatmap intensity, or should only the parent checklist task count?
- If a checklist task has no completed timestamp but individual checked items exist in `Content`, should those items be shown anywhere?
