# 005 Exclude Tags From Daily View

## Status

Accepted

## Context

TickTick backup rows can include a `Tags` field, and the parser can retain it. Daily details have limited visual space and are intended to show the task completion history that matters for review: completion time, task title, list context, and true subtask relationships.

For the current use cases, TickTick tags do not add useful signal to the daily summary.

## Decision

Do not render TickTick tags in the daily task list for now.

List/project context remains the useful secondary metadata in daily details. Tags may still be parsed for future use, but they are deliberately excluded from the visible daily view.

## Consequences

- Daily task rows stay more compact and easier to scan.
- The implementation is still compatible with TickTick exports that include tags.
- If tags become useful later, a new decision can add them to the UI without changing this historical record.
