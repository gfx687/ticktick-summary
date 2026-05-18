import { useEffect, useMemo, useRef, useState } from 'react';

import { CompletionHeatmap } from './components/CompletionHeatmap';
import { CsvImport } from './components/CsvImport';
import { DayDetails } from './components/DayDetails';
import { ListFilter } from './components/ListFilter';
import { useDaySelection } from './hooks/useDaySelection';
import { useTickTickImport } from './hooks/useTickTickImport';
import {
  filterTasksByCompletionYear,
  filterTasksByLists,
  getCompletionYears,
  getGroupedListFilterOptions,
} from './lib/taskFilters';

function App() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const detailsRef = useRef<HTMLElement | null>(null);
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedLists, setSelectedLists] = useState<string[]>([]);
  const { completedTasks, importFile, importMessage, importStatus, importSummary } = useTickTickImport();
  const completionYears = useMemo(() => getCompletionYears(completedTasks, currentYear), [completedTasks, currentYear]);
  const selectedYearTasks = useMemo(
    () => filterTasksByCompletionYear(completedTasks, selectedYear),
    [completedTasks, selectedYear],
  );
  const listGroups = useMemo(() => getGroupedListFilterOptions(selectedYearTasks), [selectedYearTasks]);
  const filteredTasks = useMemo(
    () => filterTasksByLists(selectedYearTasks, selectedLists),
    [selectedYearTasks, selectedLists],
  );
  const { clearSelectedDay, moveSelectedDay, selectedDay, selectDateFromTasks, selectHeatmapDay } = useDaySelection(
    filteredTasks,
    selectedYear,
  );

  function handleFileSelected(file: File) {
    clearSelectedDay();
    setSelectedYear(currentYear);
    setSelectedLists([]);
    void importFile(file).then((result) => {
      if (result.succeeded) {
        const currentYearTasks = filterTasksByCompletionYear(result.completedTasks, currentYear);
        setSelectedLists(
          getGroupedListFilterOptions(currentYearTasks).flatMap((group) =>
            group.options.map((option) => option.key),
          ),
        );
        selectDateFromTasks(new Date(), currentYearTasks);
      }
    });
  }

  function handleSelectedListsChange(nextSelectedLists: string[]) {
    setSelectedLists(nextSelectedLists);

    if (selectedDay) {
      selectDateFromTasks(new Date(selectedDay.date), filterTasksByLists(selectedYearTasks, nextSelectedLists));
    }
  }

  function handleYearChange(nextYear: number) {
    const nextYearTasks = filterTasksByCompletionYear(completedTasks, nextYear);
    const nextSelectedLists = getGroupedListFilterOptions(nextYearTasks).flatMap((group) =>
      group.options.map((option) => option.key),
    );

    setSelectedYear(nextYear);
    setSelectedLists(nextSelectedLists);

    if (selectedDay) {
      const nextDate = new Date(nextYear, selectedDay.date.getMonth(), selectedDay.date.getDate());
      selectDateFromTasks(nextDate, nextYearTasks);
    }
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

  useEffect(() => {
    if (!selectedDay) {
      return;
    }

    detailsRef.current?.scrollIntoView({
      block: 'start',
      behavior: 'smooth',
    });
  }, [selectedDay?.dateKey]);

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
              <div className="text-sm font-medium text-stone-500">{selectedYear}</div>
            </div>

            <CompletionHeatmap
              tasks={filteredTasks}
              selectedDate={selectedDay?.dateKey}
              year={selectedYear}
              onSelectDate={selectHeatmapDay}
            />
            <div className="mt-4 flex items-center justify-end gap-2 border-t border-stone-200 pt-4">
              <label htmlFor="heatmap-year" className="text-sm font-medium text-stone-600">
                Year
              </label>
              <select
                id="heatmap-year"
                className="rounded-md border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1"
                value={selectedYear}
                onChange={(event) => handleYearChange(Number(event.target.value))}
              >
                {completionYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {completedTasks.length > 0 ? (
            <ListFilter
              groups={listGroups}
              selectedLists={selectedLists}
              onChange={handleSelectedListsChange}
            />
          ) : null}

          <aside
            ref={detailsRef}
            aria-labelledby="details-title"
            className="rounded-lg border border-stone-200 bg-white"
          >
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
