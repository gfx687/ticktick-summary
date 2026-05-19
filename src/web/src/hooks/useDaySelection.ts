import { useCallback, useMemo, useState } from 'react';

import {
  formatDateKey,
  getIntensityLevel,
  groupCompletedTasksByDate,
  type HeatmapDay,
} from '../lib/heatmap';
import { getNavigatedDate } from '../lib/dayNavigation';
import type { CompletedTask } from '../types/ticktick';

export function useDaySelection(completedTasks: CompletedTask[], currentYear: number) {
  const [selectedDay, setSelectedDay] = useState<HeatmapDay | null>(null);
  const completedTasksByDate = useMemo(() => groupCompletedTasksByDate(completedTasks), [completedTasks]);

  const clearSelectedDay = useCallback(() => {
    setSelectedDay(null);
  }, []);

  const selectDate = useCallback((date: Date) => {
    const dateKey = formatDateKey(date);
    const tasks = completedTasksByDate[dateKey] ?? [];

    setSelectedDay({
      date,
      dateKey,
      count: tasks.length,
      tasks,
      isInYear: date.getFullYear() === currentYear,
      intensity: getIntensityLevel(tasks.length),
    });
  }, [completedTasksByDate, currentYear]);

  const moveSelectedDay = useCallback((dayOffset: number) => {
    if (!selectedDay) {
      return;
    }

    const nextDate = getNavigatedDate(selectedDay.date, Object.keys(completedTasksByDate), dayOffset, currentYear);
    selectDate(nextDate);
  }, [completedTasksByDate, currentYear, selectDate, selectedDay]);

  const selectDateFromTasks = useCallback((date: Date, tasks: CompletedTask[]) => {
    const tasksByDate = groupCompletedTasksByDate(tasks);
    const dateKey = formatDateKey(date);
    const dayTasks = tasksByDate[dateKey] ?? [];

    setSelectedDay({
      date,
      dateKey,
      count: dayTasks.length,
      tasks: dayTasks,
      isInYear: date.getFullYear() === currentYear,
      intensity: getIntensityLevel(dayTasks.length),
    });
  }, [currentYear]);

  return {
    clearSelectedDay,
    moveSelectedDay,
    selectedDay,
    selectDateFromTasks,
    selectHeatmapDay: setSelectedDay,
  };
}
