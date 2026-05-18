import { useEffect, useMemo } from 'react';

import { CompletionHeatmap } from './components/CompletionHeatmap';
import { CsvImport } from './components/CsvImport';
import { DayDetails } from './components/DayDetails';
import { useDaySelection } from './hooks/useDaySelection';
import { useTickTickImport } from './hooks/useTickTickImport';

function App() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const { completedTasks, importFile, importMessage, importStatus, importSummary } = useTickTickImport();
  const { clearSelectedDay, moveSelectedDay, selectedDay, selectDateFromTasks, selectHeatmapDay } = useDaySelection(
    completedTasks,
    currentYear,
  );

  function handleFileSelected(file: File) {
    clearSelectedDay();
    void importFile(file).then((result) => {
      if (result.succeeded) {
        selectDateFromTasks(new Date(), result.completedTasks);
      }
    });
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isFormField =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement;

      if (!selectedDay || isFormField) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        moveSelectedDay(-1);
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        moveSelectedDay(1);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveSelectedDay, selectedDay]);

  return (
    <main className="min-h-screen bg-stone-50 text-stone-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-3 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-emerald-700">
              TickTick Summary
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-stone-950">
              Completed task history
            </h1>
          </div>
          <p className="max-w-xl text-sm leading-6 text-stone-600">
            Import a TickTick CSV export to visualize completed tasks by day and inspect the
            tasks behind each date.
          </p>
        </header>

        <section className="flex flex-col gap-6">
          <CsvImport
            importMessage={importMessage}
            importStatus={importStatus}
            importSummary={importSummary}
            onFileSelected={handleFileSelected}
          />

          <section aria-labelledby="heatmap-title" className="rounded-lg border border-stone-200 bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 id="heatmap-title" className="text-base font-semibold text-stone-950">
                  Completion heatmap
                </h2>
                <p className="mt-1 text-sm text-stone-600">
                  {completedTasks.length > 0
                    ? 'Imported completions are grouped by local completion date.'
                    : 'Import a CSV to populate the current-year heatmap.'}
                </p>
              </div>
              <div className="text-sm font-medium text-stone-500">Current year</div>
            </div>

            <CompletionHeatmap
              tasks={completedTasks}
              selectedDate={selectedDay?.dateKey}
              year={currentYear}
              onSelectDate={selectHeatmapDay}
            />
          </section>

          <aside aria-labelledby="details-title" className="rounded-lg border border-stone-200 bg-white p-6">
            <DayDetails
              day={selectedDay}
              onNextDay={() => moveSelectedDay(1)}
              onPreviousDay={() => moveSelectedDay(-1)}
            />
          </aside>
        </section>
      </div>
    </main>
  );
}

export default App;
