import type { HeatmapDay } from '../lib/heatmap';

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
  hour: 'numeric',
  minute: '2-digit',
});

export function DayDetails({ day, onNextDay, onPreviousDay }: DayDetailsProps) {
  if (!day) {
    return (
      <div className="mt-8 rounded-md bg-stone-100 p-4">
        <p className="text-sm font-medium text-stone-700">No day selected</p>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Select a heatmap day after importing a CSV to see completed tasks for that date.
        </p>
      </div>
    );
  }

  const taskLabel = day.count === 1 ? 'task' : 'tasks';
  const tasks = [...day.tasks].sort(
    (firstTask, secondTask) =>
      new Date(firstTask.completedAt).getTime() - new Date(secondTask.completedAt).getTime(),
  );

  return (
    <div className="mt-8 flex flex-col gap-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-stone-500">{dateFormatter.format(day.date)}</p>
          <p className="mt-2 text-2xl font-semibold text-stone-950">
            {day.count.toLocaleString()} completed {taskLabel}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-stone-300 bg-white text-lg leading-none text-stone-700 transition hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1"
            aria-label="Previous day"
            title="Previous day"
            onClick={onPreviousDay}
          >
            <span aria-hidden="true">&lt;</span>
          </button>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-stone-300 bg-white text-lg leading-none text-stone-700 transition hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1"
            aria-label="Next day"
            title="Next day"
            onClick={onNextDay}
          >
            <span aria-hidden="true">&gt;</span>
          </button>
        </div>
      </div>

      {day.tasks.length === 0 ? (
        <div className="rounded-md bg-stone-100 p-4">
          <p className="text-sm font-medium text-stone-700">No completed tasks</p>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            This date has no completed tasks in the imported CSV.
          </p>
        </div>
      ) : (
        <ol className="flex flex-col gap-3">
          {tasks.map((task) => (
            <li key={task.id} className="rounded-md border border-stone-200 bg-white p-4">
              <p className="text-sm font-medium leading-5 text-stone-950">{task.title}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-stone-600">
                <span>{timeFormatter.format(new Date(task.completedAt))}</span>
                {task.listName ? <span>{task.listName}</span> : null}
                {task.tags.map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="rounded-sm border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-emerald-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
