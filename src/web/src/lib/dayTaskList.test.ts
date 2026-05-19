import { describe, expect, it } from 'vitest';

import { buildDayTaskRows } from './dayTaskList';
import type { CompletedTask } from '../types/ticktick';

describe('day task list utilities', () => {
  it('places visible subtasks under their parent task with tree prefixes', () => {
    const parent = makeTask('parent', 'Parent task', '2026-05-18T10:00:00.000Z', {
      sourceTaskId: 'parent-1',
    });
    const childOne = makeTask('child-1', 'First child', '2026-05-18T09:00:00.000Z', {
      sourceTaskId: 'child-1',
      parentId: 'parent-1',
      parentTitle: 'Parent task',
    });
    const childTwo = makeTask('child-2', 'Second child', '2026-05-18T11:00:00.000Z', {
      sourceTaskId: 'child-2',
      parentId: 'parent-1',
      parentTitle: 'Parent task',
    });
    const standalone = makeTask('standalone', 'Standalone', '2026-05-18T12:00:00.000Z');

    expect(buildDayTaskRows([childOne, parent, standalone, childTwo])).toEqual([
      expect.objectContaining({ task: parent, depth: 0, treePrefix: undefined, parentVisible: false }),
      expect.objectContaining({ task: childOne, depth: 1, treePrefix: '├─', parentVisible: true }),
      expect.objectContaining({ task: childTwo, depth: 1, treePrefix: '└─', parentVisible: true }),
      expect.objectContaining({ task: standalone, depth: 0, treePrefix: undefined, parentVisible: false }),
    ]);
  });

  it('keeps orphaned subtasks as separate indented rows', () => {
    const child = makeTask('child', 'Child without visible parent', '2026-05-18T09:00:00.000Z', {
      parentId: 'missing-parent',
      parentTitle: 'Missing parent',
    });

    expect(buildDayTaskRows([child])).toEqual([
      expect.objectContaining({
        task: child,
        depth: 1,
        treePrefix: '└─',
        parentTitle: 'Missing parent',
        parentVisible: false,
      }),
    ]);
  });
});

function makeTask(
  id: string,
  title: string,
  completedAt: string,
  overrides: Partial<CompletedTask> = {},
): CompletedTask {
  return {
    id,
    title,
    completedAt,
    completedDate: '2026-05-18',
    originalCompletedTime: completedAt,
    tags: [],
    sourceRowNumber: 1,
    ...overrides,
  };
}
