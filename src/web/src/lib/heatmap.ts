import type { CompletedTask } from '../types/ticktick';

export type HeatmapIntensity = 0 | 1 | 2 | 3 | 4;

export interface HeatmapDay {
  date: Date;
  dateKey: string;
  count: number;
  tasks: CompletedTask[];
  isInYear: boolean;
  intensity: HeatmapIntensity;
}

export interface HeatmapMonthLabel {
  label: string;
  weekIndex: number;
}

export interface CompletionHeatmapModel {
  year: number;
  weeks: HeatmapDay[][];
  monthLabels: HeatmapMonthLabel[];
  totalCompletions: number;
}

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function buildCompletionHeatmap(tasks: CompletedTask[], year: number): CompletionHeatmapModel {
  const tasksByDate = groupCompletedTasksByDate(tasks);
  const weeks = generateCalendarYearWeeks(year, tasksByDate);

  return {
    year,
    weeks,
    monthLabels: getMonthLabels(weeks, year),
    totalCompletions: tasks.reduce((total, task) => {
      const taskDate = parseDateKey(task.completedDate);
      return taskDate.getFullYear() === year ? total + 1 : total;
    }, 0),
  };
}

export function groupCompletedTasksByDate(tasks: CompletedTask[]): Record<string, CompletedTask[]> {
  return tasks.reduce<Record<string, CompletedTask[]>>((groups, task) => {
    const existingTasks = groups[task.completedDate] ?? [];
    groups[task.completedDate] = [...existingTasks, task];
    return groups;
  }, {});
}

export function getIntensityLevel(count: number): HeatmapIntensity {
  if (count <= 0) {
    return 0;
  }

  if (count === 1) {
    return 1;
  }

  if (count <= 3) {
    return 2;
  }

  if (count <= 6) {
    return 3;
  }

  return 4;
}

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function generateCalendarYearWeeks(
  year: number,
  tasksByDate: Record<string, CompletedTask[]>,
): HeatmapDay[][] {
  const firstDay = new Date(year, 0, 1);
  const lastDay = new Date(year, 11, 31);
  const gridStart = addDays(firstDay, -getMondayStartOffset(firstDay));
  const gridEnd = addDays(lastDay, 6 - getMondayStartOffset(lastDay));
  const weeks: HeatmapDay[][] = [];
  let week: HeatmapDay[] = [];

  for (let date = gridStart; date <= gridEnd; date = addDays(date, 1)) {
    const dateKey = formatDateKey(date);
    const tasks = tasksByDate[dateKey] ?? [];

    week.push({
      date,
      dateKey,
      count: tasks.length,
      tasks,
      isInYear: date.getFullYear() === year,
      intensity: getIntensityLevel(tasks.length),
    });

    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  return weeks;
}

function getMonthLabels(weeks: HeatmapDay[][], year: number): HeatmapMonthLabel[] {
  return MONTH_LABELS.map((label, monthIndex) => {
    const firstOfMonth = formatDateKey(new Date(year, monthIndex, 1));
    const weekIndex = weeks.findIndex((week) => week.some((day) => day.dateKey === firstOfMonth));

    return {
      label,
      weekIndex: Math.max(weekIndex, 0),
    };
  });
}

function getMondayStartOffset(date: Date): number {
  return (date.getDay() + 6) % 7;
}

function addDays(date: Date, days: number): Date {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
}

function parseDateKey(dateKey: string): Date {
  const [year = '0', month = '1', day = '1'] = dateKey.split('-');
  return new Date(Number(year), Number(month) - 1, Number(day));
}
