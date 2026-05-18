import Papa, { type ParseError } from 'papaparse';

import type {
  CompletedTask,
  TickTickCsvParseResult,
  TickTickCsvTaskRow,
  TickTickParseError,
  TickTickSkippedRow,
} from '../types/ticktick';

const REQUIRED_COLUMNS = ['title', 'completed time'] as const;

const COLUMN_NAMES = {
  folderName: 'folder name',
  title: 'title',
  completedTime: 'completed time',
  status: 'status',
  listName: 'list name',
  tags: 'tags',
  timezone: 'timezone',
} as const;

type ColumnName = (typeof COLUMN_NAMES)[keyof typeof COLUMN_NAMES];

export function parseTickTickCsv(csv: string): TickTickCsvParseResult {
  const parsed = Papa.parse<string[]>(stripBom(csv), {
    skipEmptyLines: 'greedy',
  });
  const fatalParseErrors = parsed.errors.filter((error) => error.code !== 'UndetectableDelimiter');

  if (fatalParseErrors.length > 0) {
    return {
      completedTasks: [],
      skippedRows: [],
      errors: fatalParseErrors.map(toMalformedCsvError),
    };
  }

  const rows = parsed.data;
  const headerRowIndex = findHeaderRowIndex(rows);

  if (headerRowIndex === -1) {
    return {
      completedTasks: [],
      skippedRows: [],
      errors: [
        {
          code: 'missing_header',
          message:
            'Could not find a TickTick task table header. Export a TickTick CSV backup and try again.',
        },
      ],
    };
  }

  const columns = mapColumns(rows[headerRowIndex] ?? []);
  const missingColumns = REQUIRED_COLUMNS.filter((column) => !columns.has(column));

  if (missingColumns.length > 0) {
    return {
      completedTasks: [],
      skippedRows: [],
      errors: [
        {
          code: 'missing_required_columns',
          message: `The CSV is missing required column${missingColumns.length === 1 ? '' : 's'}: ${missingColumns.join(
            ', ',
          )}.`,
          rowNumber: headerRowIndex + 1,
        },
      ],
    };
  }

  const completedTasks: CompletedTask[] = [];
  const skippedRows: TickTickSkippedRow[] = [];

  rows.slice(headerRowIndex + 1).forEach((row, index) => {
    const rowNumber = headerRowIndex + index + 2;

    if (isEmptyRow(row)) {
      skippedRows.push({ rowNumber, reason: 'empty_row' });
      return;
    }

    const taskRow = readTaskRow(row, columns);
    const title = taskRow.title.trim();
    const completedTime = taskRow.completedTime.trim();

    if (!completedTime) {
      skippedRows.push({
        rowNumber,
        reason: 'missing_completed_time',
        title: optionalValue(title),
      });
      return;
    }

    const completedAt = parseTickTickTimestamp(completedTime);

    if (!completedAt) {
      skippedRows.push({
        rowNumber,
        reason: 'invalid_completed_time',
        title: optionalValue(title),
      });
      return;
    }

    completedTasks.push({
      id: makeTaskId(rowNumber, title, completedAt),
      title: title || 'Untitled task',
      completedAt: completedAt.toISOString(),
      completedDate: formatLocalDate(completedAt),
      originalCompletedTime: completedTime,
      folderName: optionalValue(taskRow.folderName),
      status: optionalValue(taskRow.status),
      listName: optionalValue(taskRow.listName),
      tags: splitTags(taskRow.tags),
      timezone: optionalValue(taskRow.timezone),
      sourceRowNumber: rowNumber,
    });
  });

  return {
    completedTasks,
    skippedRows,
    errors: [],
  };
}

function findHeaderRowIndex(rows: string[][]): number {
  return rows.findIndex((row) => {
    const headers = new Set(row.map(normalizeHeader));
    return headers.has(COLUMN_NAMES.title) || headers.has(COLUMN_NAMES.completedTime);
  });
}

function mapColumns(headerRow: string[]): Map<ColumnName, number> {
  const columns = new Map<ColumnName, number>();

  headerRow.forEach((value, index) => {
    const normalized = normalizeHeader(value);

    if (isSupportedColumn(normalized) && !columns.has(normalized)) {
      columns.set(normalized, index);
    }
  });

  return columns;
}

function readTaskRow(row: string[], columns: Map<ColumnName, number>): TickTickCsvTaskRow {
  return {
    folderName: getColumnValue(row, columns, COLUMN_NAMES.folderName),
    title: getColumnValue(row, columns, COLUMN_NAMES.title),
    completedTime: getColumnValue(row, columns, COLUMN_NAMES.completedTime),
    status: getColumnValue(row, columns, COLUMN_NAMES.status),
    listName: getColumnValue(row, columns, COLUMN_NAMES.listName),
    tags: getColumnValue(row, columns, COLUMN_NAMES.tags),
    timezone: getColumnValue(row, columns, COLUMN_NAMES.timezone),
  };
}

function getColumnValue(row: string[], columns: Map<ColumnName, number>, column: ColumnName): string {
  const index = columns.get(column);
  return index === undefined ? '' : (row[index] ?? '');
}

function parseTickTickTimestamp(value: string): Date | null {
  const normalized = value.trim().replace(/([+-]\d{2})(\d{2})$/, '$1:$2');
  const date = new Date(normalized);

  return Number.isNaN(date.getTime()) ? null : date;
}

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function splitTags(value = ''): string[] {
  const trimmed = value.trim();

  if (!trimmed) {
    return [];
  }

  return trimmed
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function makeTaskId(rowNumber: number, title: string, completedAt: Date): string {
  return `${rowNumber}:${completedAt.toISOString()}:${title}`;
}

function isEmptyRow(row: string[]): boolean {
  return row.every((value) => value.trim() === '');
}

function normalizeHeader(value: string): string {
  return value.replace(/^\uFEFF/, '').trim().toLowerCase();
}

function isSupportedColumn(value: string): value is ColumnName {
  return Object.values(COLUMN_NAMES).includes(value as ColumnName);
}

function optionalValue(value = ''): string | undefined {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function stripBom(value: string): string {
  return value.replace(/^\uFEFF/, '');
}

function toMalformedCsvError(error: ParseError): TickTickParseError {
  return {
    code: 'malformed_csv',
    message: error.message || 'The CSV could not be parsed. Check the export file and try again.',
    rowNumber: typeof error.row === 'number' ? error.row + 1 : undefined,
  };
}
