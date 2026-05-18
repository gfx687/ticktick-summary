import { useMemo, useState } from 'react';

import { parseTickTickCsv } from '../lib/ticktickCsv';
import type { CompletedTask, TickTickParseError, TickTickSkippedRow } from '../types/ticktick';

export type ImportStatus = 'idle' | 'parsing' | 'success' | 'error';

export interface ImportSummary {
  fileName: string;
  completedTasks: CompletedTask[];
  skippedRows: TickTickSkippedRow[];
  errors: TickTickParseError[];
}

interface ImportFileResult {
  completedTasks: CompletedTask[];
  succeeded: boolean;
}

export function useTickTickImport() {
  const [completedTasks, setCompletedTasks] = useState<CompletedTask[]>([]);
  const [importStatus, setImportStatus] = useState<ImportStatus>('idle');
  const [importSummary, setImportSummary] = useState<ImportSummary | null>(null);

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

  async function importFile(file: File): Promise<ImportFileResult> {
    setImportStatus('parsing');
    setImportSummary(null);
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
        return {
          completedTasks: [],
          succeeded: false,
        };
      }

      setCompletedTasks(result.completedTasks);
      setImportStatus('success');
      return {
        completedTasks: result.completedTasks,
        succeeded: true,
      };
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
      return {
        completedTasks: [],
        succeeded: false,
      };
    }
  }

  return {
    completedTasks,
    importFile,
    importMessage,
    importStatus,
    importSummary,
  };
}
