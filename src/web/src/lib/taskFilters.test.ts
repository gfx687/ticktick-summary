import { describe, expect, it } from 'vitest';

import {
  filterTasksByCompletionYear,
  filterTasksByLists,
  getCompletionYears,
  getGroupedListFilterOptions,
  getListFilterOptions,
  UNFOLDERED_FOLDER_NAME,
  UNLISTED_LIST_NAME,
} from './taskFilters';
import type { CompletedTask } from '../types/ticktick';

describe('task filter utilities', () => {
  it('derives sorted list options with counts', () => {
    expect(
      getListFilterOptions([
        makeTask('1', 'Inbox'),
        makeTask('2', 'Projects'),
        makeTask('3', 'Inbox'),
        makeTask('4'),
      ]),
    ).toEqual([
      { key: 'No folder\u0000Inbox', name: 'Inbox', count: 2 },
      { key: `No folder\u0000${UNLISTED_LIST_NAME}`, name: UNLISTED_LIST_NAME, count: 1 },
      { key: 'No folder\u0000Projects', name: 'Projects', count: 1 },
    ]);
  });

  it('returns all tasks when no lists are selected', () => {
    const tasks = [makeTask('1', 'Inbox'), makeTask('2', 'Projects')];

    expect(filterTasksByLists(tasks, [])).toBe(tasks);
  });

  it('filters tasks by one or more selected lists', () => {
    const tasks = [makeTask('1', 'Inbox'), makeTask('2', 'Projects'), makeTask('3')];

    expect(filterTasksByLists(tasks, ['No folder\u0000Inbox', `No folder\u0000${UNLISTED_LIST_NAME}`])).toEqual([
      tasks[0],
      tasks[2],
    ]);
  });

  it('filters tasks by local completion year', () => {
    const tasks = [
      makeTask('1', 'Inbox', undefined, '2025-12-31'),
      makeTask('2', 'Inbox', undefined, '2026-01-01'),
      makeTask('3', 'Inbox', undefined, '2026-12-31'),
      makeTask('4', 'Inbox', undefined, '2027-01-01'),
    ];

    expect(filterTasksByCompletionYear(tasks, 2026)).toEqual([tasks[1], tasks[2]]);
  });

  it('derives available completion years with a fallback year', () => {
    expect(
      getCompletionYears(
        [
          makeTask('1', 'Inbox', undefined, '2025-12-31'),
          makeTask('2', 'Inbox', undefined, '2026-01-01'),
        ],
        2027,
      ),
    ).toEqual([2027, 2026, 2025]);
  });

  it('groups list options by folder', () => {
    expect(
      getGroupedListFilterOptions([
        makeTask('1', 'Inbox', 'Personal'),
        makeTask('2', 'Projects', 'Work'),
        makeTask('3', 'Inbox', 'Personal'),
        makeTask('4', 'Errands'),
      ]),
    ).toEqual([
      {
        folderName: UNFOLDERED_FOLDER_NAME,
        options: [{ key: 'No folder\u0000Errands', name: 'Errands', count: 1 }],
        totalCount: 1,
      },
      {
        folderName: 'Personal',
        options: [{ key: 'Personal\u0000Inbox', name: 'Inbox', count: 2 }],
        totalCount: 2,
      },
      {
        folderName: 'Work',
        options: [{ key: 'Work\u0000Projects', name: 'Projects', count: 1 }],
        totalCount: 1,
      },
    ]);
  });
});

function makeTask(
  id: string,
  listName?: string,
  folderName?: string,
  completedDate = '2026-05-18',
): CompletedTask {
  return {
    id,
    title: `Task ${id}`,
    completedAt: `${completedDate}T12:00:00.000Z`,
    completedDate,
    originalCompletedTime: `${completedDate}T12:00:00+0000`,
    folderName,
    listName,
    tags: [],
    sourceRowNumber: 1,
  };
}
