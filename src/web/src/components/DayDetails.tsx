import type { HeatmapDay } from '../lib/heatmap';
import { buildDayTaskRows } from '../lib/dayTaskList';

interface DayDetailsProps {
  day: HeatmapDay | null;
  onNextDay?: () => void;
  onPreviousDay?: () => void;
}

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});

const timeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: '2-digit',
  hour12: false,
  minute: '2-digit',
});

export function DayDetails({ day, onNextDay, onPreviousDay }: DayDetailsProps) {
  if (!day) {
    return (
      <>
        <h2 id="details-title" className="p-6 text-xl font-semibold text-stone-950">
          No day selected
        </h2>
        <div className="mx-6 mb-6 rounded-md bg-stone-100 p-4">
          <p className="text-sm leading-6 text-stone-600">
            Select a heatmap day after importing a CSV to see completed tasks for that date.
          </p>
        </div>
      </>
    );
  }

  const taskLabel = day.count === 1 ? 'task' : 'tasks';
  const taskRows = buildDayTaskRows(day.tasks);

  return (
    <div className="flex flex-col gap-4">
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-stone-200 bg-white/95 p-6 backdrop-blur">
        <div>
          <h2 id="details-title" className="text-2xl font-semibold text-stone-950">
            {dateFormatter.format(day.date)}
          </h2>
          <p className="mt-3 text-base font-semibold text-stone-700">
            {day.count.toLocaleString()} completed {taskLabel}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-stone-300 bg-white text-base leading-none text-stone-700 transition hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1"
            aria-label="Previous day"
            title="Previous day"
            onClick={onPreviousDay}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-stone-300 bg-white text-base leading-none text-stone-700 transition hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1"
            aria-label="Next day"
            title="Next day"
            onClick={onNextDay}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {day.tasks.length === 0 ? (
        <div className="mx-6 mb-6 rounded-md bg-stone-100 p-3">
          <p className="text-sm font-medium text-stone-700">No completed tasks</p>
          <p className="mt-1 text-sm leading-5 text-stone-600">
            This date has no completed tasks in the imported CSV.
          </p>
        </div>
      ) : (
        <ol className="mx-6 mb-6 flex flex-col divide-y divide-stone-100 rounded-md border border-stone-200 bg-white">
          {taskRows.map(({ depth, parentTitle, parentVisible, task, treePrefix }) => (
            <li key={task.id} className="grid grid-cols-[3rem_minmax(0,1fr)_auto] gap-2 px-3 py-2 text-sm">
              <span className="text-xs font-medium tabular-nums text-stone-500">
                {timeFormatter.format(new Date(task.completedAt))}
              </span>
              <div className="min-w-0" style={{ paddingLeft: depth > 0 ? `${depth * 1.25}rem` : undefined }}>
                <div className="flex min-w-0 items-baseline gap-2">
                  {treePrefix ? (
                    <span className="shrink-0 font-mono text-xs font-semibold text-stone-400" aria-hidden="true">
                      {treePrefix}
                    </span>
                  ) : null}
                  <span
                    className="min-w-0 whitespace-normal break-words font-medium leading-5 text-stone-950"
                    title={task.title}
                  >
                    {task.title}
                  </span>
                </div>
                {parentTitle && !parentVisible ? (
                  <p className="mt-1 break-words text-xs leading-4 text-stone-500">Parent: {parentTitle}</p>
                ) : null}
              </div>
              {task.listName ? (
                <span className="whitespace-nowrap text-xs text-stone-500" title={task.listName}>
                  {task.listName}
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
