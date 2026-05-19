import { useMemo } from 'react';

import {
  buildCompletionHeatmap,
  type HeatmapDay,
  type HeatmapIntensity,
} from '../lib/heatmap';
import type { CompletedTask } from '../types/ticktick';

interface CompletionHeatmapProps {
  tasks: CompletedTask[];
  selectedDate?: string | null;
  year?: number;
  onSelectDate?: (day: HeatmapDay) => void;
}

const INTENSITY_CLASSES: Record<HeatmapIntensity, string> = {
  0: 'border-stone-200 bg-stone-100 hover:bg-stone-200',
  1: 'border-emerald-200 bg-emerald-200 hover:bg-emerald-300',
  2: 'border-emerald-300 bg-emerald-400 hover:bg-emerald-500',
  3: 'border-emerald-500 bg-emerald-600 hover:bg-emerald-700',
  4: 'border-emerald-700 bg-emerald-800 hover:bg-emerald-900',
};

const WEEKDAY_LABELS = [
  { label: 'Mon', row: 1 },
  { label: 'Wed', row: 3 },
  { label: 'Fri', row: 5 },
];

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

export function CompletionHeatmap({
  tasks,
  selectedDate,
  year = new Date().getFullYear(),
  onSelectDate,
}: CompletionHeatmapProps) {
  const heatmap = useMemo(() => buildCompletionHeatmap(tasks, year), [tasks, year]);
  const weeks = heatmap.weeks;

  return (
    <div className="mt-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="font-medium text-stone-700">
          {heatmap.totalCompletions.toLocaleString()} completions in {heatmap.year}
        </p>
        <div className="flex items-center gap-2 text-xs text-stone-500" aria-hidden="true">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span
              key={level}
              className={`h-3 w-3 rounded-sm border ${INTENSITY_CLASSES[level as HeatmapIntensity]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-6 pr-2">
        <div
          className="grid min-w-[760px] gap-x-2"
          style={{ gridTemplateColumns: '2rem 1fr' }}
        >
          <div />
          <div
            className="grid h-5 text-xs text-stone-500"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
          >
            {heatmap.monthLabels.map((month) => (
              <span
                key={month.label}
                className="whitespace-nowrap"
                style={{ gridColumnStart: month.weekIndex + 1 }}
              >
                {month.label}
              </span>
            ))}
          </div>

          <div className="grid grid-rows-7 gap-1 py-px text-xs text-stone-500">
            {WEEKDAY_LABELS.map((weekday) => (
              <span
                key={weekday.label}
                className="leading-3"
                style={{ gridRowStart: weekday.row }}
              >
                {weekday.label}
              </span>
            ))}
          </div>

          <div
            className="grid gap-1"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
          >
            {weeks.map((week) => (
              <div key={week[0]?.dateKey} className="grid grid-rows-7 gap-1">
                {week.map((day) => {
                  const isSelected = selectedDate === day.dateKey;
                  const taskLabel = day.count === 1 ? 'task' : 'tasks';

                  return (
                    <button
                      key={day.dateKey}
                      type="button"
                      className={[
                        'aspect-square min-h-3 rounded-sm border transition focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1',
                        INTENSITY_CLASSES[day.intensity],
                        day.isInYear ? '' : 'opacity-30',
                        isSelected ? 'ring-2 ring-amber-500 ring-offset-1' : '',
                      ].join(' ')}
                      aria-label={`${dateFormatter.format(day.date)}: ${day.count} completed ${taskLabel}`}
                      aria-pressed={isSelected}
                      title={`${dateFormatter.format(day.date)}: ${day.count} completed ${taskLabel}`}
                      onClick={() => onSelectDate?.(day)}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
