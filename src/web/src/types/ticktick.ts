export interface TickTickCsvTaskRow {
  folderName?: string;
  title: string;
  kind?: string;
  completedTime: string;
  status?: string;
  listName?: string;
  tags?: string;
  timezone?: string;
  taskId?: string;
  parentId?: string;
}

export interface CompletedTask {
  id: string;
  title: string;
  kind?: string;
  completedAt: string;
  completedDate: string;
  originalCompletedTime: string;
  folderName?: string;
  status?: string;
  listName?: string;
  tags: string[];
  timezone?: string;
  sourceTaskId?: string;
  parentId?: string;
  parentTitle?: string;
  sourceRowNumber: number;
}

export type TickTickSkippedRowReason =
  | 'empty_row'
  | 'missing_completed_time'
  | 'invalid_completed_time';

export interface TickTickSkippedRow {
  rowNumber: number;
  reason: TickTickSkippedRowReason;
  title?: string;
}

export type TickTickParseErrorCode =
  | 'malformed_csv'
  | 'missing_header'
  | 'missing_required_columns';

export interface TickTickParseError {
  code: TickTickParseErrorCode;
  message: string;
  rowNumber?: number;
}

export interface TickTickCsvParseResult {
  completedTasks: CompletedTask[];
  skippedRows: TickTickSkippedRow[];
  errors: TickTickParseError[];
}
