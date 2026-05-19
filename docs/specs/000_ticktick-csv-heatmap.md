---
creation_date: 2026-05-18
status: completed
---

# TickTick CSV Completion Heatmap

## Problem

TickTick users can export task history, but the export is not easy to scan for completion patterns over time. The first version should let a user load a TickTick CSV export and visually explore completed-task history as a GitHub-style contribution heatmap.

## Goals

- Let the user import a TickTick CSV export directly in the browser.
- Parse completed tasks from the CSV without requiring TickTick API access or account authentication.
- Display completed-task counts by day in a GitHub-style calendar heatmap.
- Let the user click a day in the heatmap and see the specific tasks completed on that day.
- Build as a Vite, React, and Tailwind single-page client application with no server-side rendering.

## Non-Goals

- Pulling data from the TickTick API.
- Persisting imported task data across browser sessions.
- Syncing with a TickTick account.
- Editing, completing, or deleting TickTick tasks.
- Supporting non-CSV import formats.
- Building analytics beyond daily completion counts and per-day task lists.
- Supporting SSR or backend processing.

## Requirements

### CSV Import

- The app must provide a CSV file input or drag-and-drop import surface.
- CSV parsing must happen locally in the browser.
- The app must extract completed tasks and group them by completion date.
- The app must ignore tasks that do not have a completed date.
- The app must show a clear error state if the CSV cannot be parsed or required completion data is unavailable.
- The app must handle an empty valid CSV by showing an empty heatmap state instead of crashing.

### TickTick CSV Fields

- The app must support TickTick backup CSV files with metadata lines before the task table header.
- The app must detect the task table header row before parsing task records.
- The app should support these TickTick CSV export fields:
  - `Title` for task title
  - `Completed Time` for completed date and time
  - `Status` for task status, when useful
  - `List Name` for project/list name
  - `Tags` for tags, when useful
  - `Timezone` for the task timezone metadata
- Tags are supported as import data but deliberately excluded from daily task rows for the current use cases; see [Exclude Tags From Daily View](../decisions/005_exclude-tags-from-daily-view.md).
- TickTick task content/checklist items are deliberately excluded from daily task rows; see [Ignore Checklist Items in Daily View](../decisions/004_ignore-checklist-items-in-daily-view.md).
- Field names should be matched case-insensitively where practical.
- If TickTick CSV column names vary, the first version may support a documented expected column set and report unsupported exports clearly.
- Completion timestamps with timezone offsets must be converted to the user's local frontend date/time before grouping and display.

### Heatmap

- The app must render a GitHub-style day-by-day heatmap.
- Each day cell must represent the number of tasks completed on that date.
- Cell intensity must increase as the completed-task count increases.
- The heatmap must include enough context for the user to understand dates, such as month labels and weekday alignment.
- The default visible range must cover the current calendar year in the user's local time.
- Heatmap weeks must start on Monday.
- Days with zero completed tasks must be visually distinct from days with one or more completed tasks.

### Day Selection

- Clicking a day cell must select that day.
- The selected day must be visually indicated.
- The app must show the selected date, completed-task count, and list of task titles completed on that date.
- If available, each task row should show useful secondary metadata such as project/list name. Tags are intentionally not shown per [Exclude Tags From Daily View](../decisions/005_exclude-tags-from-daily-view.md).
- Clicking a day with zero completed tasks must show an empty-state message for that day.

### UI States

- Before import, the app must show an import-focused empty state.
- While parsing, the app must show a loading or processing state.
- After successful import, the app must show summary information, the heatmap, and the selected-day task list.
- On parse failure, the app must show an actionable error message and allow the user to import a different file.

### Technical Constraints

- Use Vite for the application build setup.
- Use React for UI components and state management.
- Use Tailwind CSS for styling.
- Use a well-tested browser CSV parser instead of custom low-level CSV parsing.
- Keep the frontend app and frontend tooling under `src/web/`.
- Do not use SSR.
- Do not require a backend service for v1.
- Keep imported CSV data in browser memory only for v1.
- Development must be supported through the project's devcontainer.

### Development Environment

- The repository must include a devcontainer configuration for local development.
- The devcontainer must provide the Node.js/npm environment needed to run the Vite app.
- The Vite development server must be reachable from the host machine when run inside the devcontainer.
- Dependency installation and build verification should be performed inside the devcontainer when practical.

## Acceptance Criteria

- Given a valid TickTick CSV export containing completed tasks, when the user imports it, then the app displays a current-year heatmap with daily completion counts.
- Given the heatmap is displayed, when the user clicks a day with completed tasks, then the app displays the task titles completed on that day.
- Given the heatmap is displayed, when the user clicks a day with no completed tasks, then the app displays that date with a zero-task empty state.
- Given a CSV contains tasks without completed dates, when imported, then those tasks are excluded from heatmap counts.
- Given a malformed or unsupported CSV is imported, then the app shows an error and keeps the import flow available.
- Given the imported CSV has no completed tasks, then the app shows an empty heatmap state and does not crash.
- Given the app is loaded, then it runs fully in the browser without authentication, API keys, SSR, or backend calls.
- Given a developer opens the repository in its devcontainer, then the frontend development commands can be run from inside the container.
