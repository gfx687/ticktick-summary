import { type ChangeEvent, type DragEvent, useMemo, useState } from 'react';

import { CompletionHeatmap } from './components/CompletionHeatmap';
import { DayDetails } from './components/DayDetails';
import { parseTickTickCsv } from './lib/ticktickCsv';
import {
  formatDateKey,
  getIntensityLevel,
  groupCompletedTasksByDate,
  type HeatmapDay,
} from './lib/heatmap';
import type { CompletedTask, TickTickParseError, TickTickSkippedRow } from './types/ticktick';

type ImportStatus = 'idle' | 'parsing' | 'success' | 'error';

interface ImportSummary {
  fileName: string;
  completedTasks: CompletedTask[];
  skippedRows: TickTickSkippedRow[];
  errors: TickTickParseError[];
}

function App() {
  const [selectedDay, setSelectedDay] = useState<HeatmapDay | null>(null);
  const [completedTasks, setCompletedTasks] = useState<CompletedTask[]>([]);
  const [importStatus, setImportStatus] = useState<ImportStatus>('idle');
  const [importSummary, setImportSummary] = useState<ImportSummary | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const currentYear = new Date().getFullYear();
  const completedTasksByDate = useMemo(() => groupCompletedTasksByDate(completedTasks), [completedTasks]);

  const importMessage = useMemo(() => {
    if (importStatus === 'parsing') {
      return 'Parsing CSV locally in this browser.';
    }

    if (importStatus === 'success' && importSummary) {
      if (importSummary.completedTasks.length === 0) {
        return `${importSummary.fileName} imported, but no completed tasks were found.`;
      }

      return `${importSummary.fileName} imported with ${importSummary.completedTasks.length.toLocaleString()} completed tasks.`;
    }

    if (importStatus === 'error') {
      return 'The CSV could not be imported. Choose another TickTick CSV export and try again.';
    }

    return 'Choose or drop a TickTick CSV backup export.';
  }, [importStatus, importSummary]);

  async function handleFile(file: File) {
    setImportStatus('parsing');
    setImportSummary(null);
    setSelectedDay(null);
    setCompletedTasks([]);

    try {
      const csv = await file.text();
      const result = parseTickTickCsv(csv);
      const nextSummary = {
        fileName: file.name,
        completedTasks: result.completedTasks,
        skippedRows: result.skippedRows,
        errors: result.errors,
      };

      setImportSummary(nextSummary);

      if (result.errors.length > 0) {
        setImportStatus('error');
        return;
      }

      setCompletedTasks(result.completedTasks);
      setImportStatus('success');
    } catch {
      setImportSummary({
        fileName: file.name,
        completedTasks: [],
        skippedRows: [],
        errors: [
          {
            code: 'malformed_csv',
            message: 'The selected file could not be read. Choose a CSV export and try again.',
          },
        ],
      });
      setImportStatus('error');
    }
  }

  function handleFileInputChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (file) {
      void handleFile(file);
    }
  }

  function handleDragOver(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();

    if (event.currentTarget.contains(event.relatedTarget as Node | null)) {
      return;
    }

    setIsDragging(false);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files[0];

    if (file) {
      void handleFile(file);
    }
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

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="flex min-h-[540px] flex-col gap-6">
            <section
              aria-labelledby="import-title"
              className={[
                'rounded-lg border border-dashed bg-white p-6 transition',
                isDragging ? 'border-emerald-500 bg-emerald-50' : 'border-stone-300',
              ].join(' ')}
            >
              <div className="flex flex-col gap-4">
                <label
                  htmlFor="csv-file"
                  className="flex cursor-pointer flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <span>
                    <span id="import-title" className="block text-base font-semibold text-stone-950">
                      CSV import
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-stone-600">
                      {importMessage}
                    </span>
                  </span>
                  <span
                    className={[
                      'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium shadow-sm transition focus-within:outline-none focus-within:ring-2 focus-within:ring-emerald-700 focus-within:ring-offset-2',
                      importStatus === 'parsing'
                        ? 'bg-stone-300 text-stone-600'
                        : 'bg-emerald-700 text-white hover:bg-emerald-800',
                    ].join(' ')}
                  >
                    {importStatus === 'parsing' ? 'Processing...' : 'Choose CSV'}
                  </span>
                  <input
                    id="csv-file"
                    type="file"
                    accept=".csv,text/csv"
                    className="sr-only"
                    disabled={importStatus === 'parsing'}
                    onChange={handleFileInputChange}
                  />
                </label>

                {importSummary ? (
                  <div
                    className={[
                      'rounded-md border p-4 text-sm',
                      importStatus === 'error'
                        ? 'border-red-200 bg-red-50 text-red-900'
                        : 'border-stone-200 bg-stone-50 text-stone-700',
                    ].join(' ')}
                  >
                    {importStatus === 'error' ? (
                      <>
                        <p className="font-medium">Import failed</p>
                        <ul className="mt-2 space-y-1">
                          {importSummary.errors.map((error) => (
                            <li key={`${error.code}-${error.rowNumber ?? 'file'}`}>
                              {error.rowNumber ? `Row ${error.rowNumber}: ` : ''}
                              {error.message}
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <div className="grid gap-2 sm:grid-cols-3">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                            Completed
                          </p>
                          <p className="mt-1 text-lg font-semibold text-stone-950">
                            {importSummary.completedTasks.length.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                            Skipped
                          </p>
                          <p className="mt-1 text-lg font-semibold text-stone-950">
                            {importSummary.skippedRows.length.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                            File
                          </p>
                          <p className="mt-1 truncate font-medium text-stone-950">
                            {importSummary.fileName}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            </section>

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
                onSelectDate={setSelectedDay}
              />
            </section>
          </div>

          <aside aria-labelledby="details-title" className="rounded-lg border border-stone-200 bg-white p-6">
            <h2 id="details-title" className="text-base font-semibold text-stone-950">
              Day details
            </h2>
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
