import { describe, expect, it } from 'vitest';

import { buildCompletionHeatmap, formatDateKey, getIntensityLevel, groupCompletedTasksByDate } from './heatmap';
import type { CompletedTask } from '../types/ticktick';

describe('heatmap utilities', () => {
  it('generates a Monday-start calendar grid for the requested year', () => {
    const heatmap = buildCompletionHeatmap([], 2026);
    const firstDay = heatmap.weeks[0]?.[0];
    const lastWeek = heatmap.weeks.at(-1);
    const lastDay = lastWeek?.at(-1);
    const visibleYearDays = heatmap.weeks.flat().filter((day) => day.isInYear);

    expect(firstDay?.dateKey).toBe('2025-12-29');
    expect(firstDay?.date.getDay()).toBe(1);
    expect(lastDay?.dateKey).toBe('2027-01-03');
    expect(lastDay?.date.getDay()).toBe(0);
    expect(visibleYearDays).toHaveLength(365);
  });

  it('generates all days for a leap year', () => {
    const heatmap = buildCompletionHeatmap([], 2024);
    const visibleYearDays = heatmap.weeks.flat().filter((day) => day.isInYear);

    expect(visibleYearDays).toHaveLength(366);
    expect(visibleYearDays.some((day) => day.dateKey === '2024-02-29')).toBe(true);
  });

  it('groups completed tasks by local completion date', () => {
    const tasks = [
      makeTask('a', '2026-05-18'),
      makeTask('b', '2026-05-18'),
      makeTask('c', '2026-05-19'),
    ];

    expect(groupCompletedTasksByDate(tasks)).toEqual({
      '2026-05-18': [tasks[0], tasks[1]],
      '2026-05-19': [tasks[2]],
    });
  });

  it('attaches counts and tasks to their matching calendar days', () => {
    const tasks = [makeTask('a', '2026-05-18'), makeTask('b', '2026-05-18')];
    const heatmap = buildCompletionHeatmap(tasks, 2026);
    const day = heatmap.weeks.flat().find((entry) => entry.dateKey === '2026-05-18');

    expect(day).toMatchObject({
      count: 2,
      intensity: 1,
      tasks,
      isInYear: true,
    });
    expect(heatmap.totalCompletions).toBe(2);
  });

  it('excludes tasks outside the visible year from the yearly total', () => {
    const heatmap = buildCompletionHeatmap([makeTask('a', '2025-12-31'), makeTask('b', '2026-01-01')], 2026);

    expect(heatmap.totalCompletions).toBe(1);
  });

  it('buckets completion counts into intensity levels', () => {
    expect([0, 1, 2, 3, 5, 6, 9, 10, 12].map(getIntensityLevel)).toEqual([0, 1, 1, 2, 2, 3, 3, 4, 4]);
  });

  it('formats dates as local YYYY-MM-DD keys', () => {
    expect(formatDateKey(new Date(2026, 4, 8))).toBe('2026-05-08');
  });
});

function makeTask(id: string, completedDate: string): CompletedTask {
  return {
    id,
    title: `Task ${id}`,
    completedAt: `${completedDate}T12:00:00.000Z`,
    completedDate,
    originalCompletedTime: `${completedDate}T12:00:00+0000`,
    tags: [],
    sourceRowNumber: 1,
  };
}
