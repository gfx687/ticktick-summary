import { useMemo, useState } from 'react';

import {
  formatDateKey,
  getIntensityLevel,
  groupCompletedTasksByDate,
  type HeatmapDay,
} from '../lib/heatmap';
import type { CompletedTask } from '../types/ticktick';

export function useDaySelection(completedTasks: CompletedTask[], currentYear: number) {
  const [selectedDay, setSelectedDay] = useState<HeatmapDay | null>(null);
  const completedTasksByDate = useMemo(() => groupCompletedTasksByDate(completedTasks), [completedTasks]);

  function clearSelectedDay() {
    setSelectedDay(null);
  }

  function selectDate(date: Date) {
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
  }

  function moveSelectedDay(dayOffset: number) {
    if (!selectedDay) {
      return;
    }

    const nextDate = new Date(selectedDay.date);
    nextDate.setDate(nextDate.getDate() + dayOffset);
    selectDate(nextDate);
  }

  function selectDateFromTasks(date: Date, tasks: CompletedTask[]) {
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
  }

  return {
    clearSelectedDay,
    moveSelectedDay,
    selectedDay,
    selectDateFromTasks,
    selectHeatmapDay: setSelectedDay,
  };
}
