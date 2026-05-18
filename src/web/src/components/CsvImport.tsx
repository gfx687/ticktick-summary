import { type ChangeEvent, type DragEvent, useState } from 'react';

import type { ImportStatus, ImportSummary } from '../hooks/useTickTickImport';

interface CsvImportProps {
  importMessage: string;
  importStatus: ImportStatus;
  importSummary: ImportSummary | null;
  onFileSelected: (file: File) => void;
}

export function CsvImport({
  importMessage,
  importStatus,
  importSummary,
  onFileSelected,
}: CsvImportProps) {
  const [isDragging, setIsDragging] = useState(false);
  const isParsing = importStatus === 'parsing';

  function handleFileInputChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (file) {
      onFileSelected(file);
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
      onFileSelected(file);
    }
  }

  return (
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
            <span className="mt-1 block text-sm leading-6 text-stone-600">{importMessage}</span>
          </span>
          <span
            className={[
              'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium shadow-sm transition focus-within:outline-none focus-within:ring-2 focus-within:ring-emerald-700 focus-within:ring-offset-2',
              isParsing ? 'bg-stone-300 text-stone-600' : 'bg-emerald-700 text-white hover:bg-emerald-800',
            ].join(' ')}
          >
            {isParsing ? 'Processing...' : 'Choose CSV'}
          </span>
          <input
            id="csv-file"
            type="file"
            accept=".csv,text/csv"
            className="sr-only"
            disabled={isParsing}
            onChange={handleFileInputChange}
          />
        </label>

        <ImportSummaryPanel importStatus={importStatus} importSummary={importSummary} />
      </div>
    </section>
  );
}

function ImportSummaryPanel({
  importStatus,
  importSummary,
}: Pick<CsvImportProps, 'importStatus' | 'importSummary'>) {
  if (!importSummary) {
    return null;
  }

  return (
    <div
      className={[
        'rounded-md border p-4 text-sm',
        importStatus === 'error' ? 'border-red-200 bg-red-50 text-red-900' : 'border-stone-200 bg-stone-50 text-stone-700',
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
          <ImportMetric label="Completed" value={importSummary.completedTasks.length.toLocaleString()} />
          <ImportMetric label="Skipped" value={importSummary.skippedRows.length.toLocaleString()} />
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-500">File</p>
            <p className="mt-1 truncate font-medium text-stone-950">{importSummary.fileName}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function ImportMetric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{label}</p>
      <p className="mt-1 text-lg font-semibold text-stone-950">{value}</p>
    </div>
  );
}
