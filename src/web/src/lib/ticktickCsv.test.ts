import { describe, expect, it } from 'vitest';

import { parseTickTickCsv } from './ticktickCsv';
import sampleTickTickExport from '../fixtures/sample-ticktick-export.csv?raw';

describe('parseTickTickCsv', () => {
  it('normalizes completed TickTick rows', () => {
    const result = parseTickTickCsv(`Title,Completed Time,Status,List Name,Tags,Timezone
Write parser,2026-05-18T09:15:00+0000,2,Inbox,"work,focus",UTC
Plan heatmap,,0,Inbox,,UTC`);

    expect(result.errors).toEqual([]);
    expect(result.completedTasks).toEqual([
      expect.objectContaining({
        title: 'Write parser',
        completedAt: '2026-05-18T09:15:00.000Z',
        completedDate: formatLocalDate(new Date('2026-05-18T09:15:00.000Z')),
        status: '2',
        listName: 'Inbox',
        tags: ['work', 'focus'],
        timezone: 'UTC',
        sourceRowNumber: 2,
      }),
    ]);
    expect(result.skippedRows).toEqual([
      {
        rowNumber: 3,
        reason: 'missing_completed_time',
        title: 'Plan heatmap',
      },
    ]);
  });

  it('detects the task table header after TickTick metadata rows', () => {
    const result = parseTickTickCsv(`"Date: 2026-05-18+0000"
"Version: 7.2"
"Status:
0 Normal
1 Completed"
"Folder Name","List Name","Title","Completed Time","Status","Tags","Timezone"
"Projects","Launch","Ship v1","2026-05-17T22:30:00+0000","2","release","UTC"`);

    expect(result.errors).toEqual([]);
    expect(result.completedTasks).toHaveLength(1);
    expect(result.completedTasks[0]).toMatchObject({
      title: 'Ship v1',
      folderName: 'Projects',
      listName: 'Launch',
      sourceRowNumber: 5,
    });
  });

  it('returns an actionable error for malformed CSV', () => {
    const result = parseTickTickCsv(`Title,Completed Time
"Broken task,2026-05-18T09:15:00+0000`);

    expect(result.completedTasks).toEqual([]);
    expect(result.errors).toEqual([
      expect.objectContaining({
        code: 'malformed_csv',
      }),
    ]);
  });

  it('reports unsupported CSV without the TickTick task header', () => {
    const result = parseTickTickCsv(`Name,Done At
Write parser,2026-05-18T09:15:00+0000`);

    expect(result.completedTasks).toEqual([]);
    expect(result.errors).toEqual([
      expect.objectContaining({
        code: 'missing_header',
      }),
    ]);
  });

  it('reports TickTick-like CSV missing required completion columns', () => {
    const result = parseTickTickCsv(`Title,Status
Write parser,2`);

    expect(result.completedTasks).toEqual([]);
    expect(result.errors).toEqual([
      expect.objectContaining({
        code: 'missing_required_columns',
        message: 'The CSV is missing required column: completed time.',
        rowNumber: 1,
      }),
    ]);
  });

  it('skips rows with invalid completion timestamps', () => {
    const result = parseTickTickCsv(`Title,Completed Time
Bad date,not-a-date`);

    expect(result.completedTasks).toEqual([]);
    expect(result.skippedRows).toEqual([
      {
        rowNumber: 2,
        reason: 'invalid_completed_time',
        title: 'Bad date',
      },
    ]);
  });

  it('converts timezone offsets before deriving the local completion date', () => {
    const result = parseTickTickCsv(`Title,Completed Time
Offset task,2026-01-01T01:30:00+0200`);
    const expectedInstant = new Date('2025-12-31T23:30:00.000Z');

    expect(result.errors).toEqual([]);
    expect(result.completedTasks[0]).toMatchObject({
      completedAt: expectedInstant.toISOString(),
      completedDate: formatLocalDate(expectedInstant),
    });
  });

  it('retains TickTick structural fields and parent metadata without modeling checklist items', () => {
    const result = parseTickTickCsv(`"Folder Name","List Name","Title","Kind","Tags","Content","Is Check list","Status","Completed Time","Timezone","taskId","parentId"
"Projects","Launch","Parent task","TEXT","","","N","0","","UTC","parent-1",""
"Projects","Launch","Child task","TEXT","","","N","2","2026-05-18T09:15:00+0000","UTC","child-1","parent-1"
"Projects","Launch","Checklist task","CHECKLIST","","▫first item
▪second item
plain note","Y","2","2026-05-18T10:15:00+0000","UTC","check-1",""`);

    expect(result.errors).toEqual([]);
    expect(result.completedTasks).toHaveLength(2);
    expect(result.completedTasks[0]).toMatchObject({
      title: 'Child task',
      kind: 'TEXT',
      sourceTaskId: 'child-1',
      parentId: 'parent-1',
      parentTitle: 'Parent task',
    });
    expect(result.completedTasks[1]).toMatchObject({
      title: 'Checklist task',
      kind: 'CHECKLIST',
      sourceTaskId: 'check-1',
    });
    expect(result.completedTasks[1]).not.toHaveProperty('checklistItems');
    expect(result.completedTasks[1]).not.toHaveProperty('content');
  });

  it('returns an empty task set for an empty valid TickTick table', () => {
    const result = parseTickTickCsv('Title,Completed Time,Status,List Name,Tags,Timezone');

    expect(result).toEqual({
      completedTasks: [],
      skippedRows: [],
      errors: [],
    });
  });

  it('parses the anonymized sample TickTick export fixture', () => {
    const result = parseTickTickCsv(sampleTickTickExport);

    expect(result.errors).toEqual([]);
    expect(result.completedTasks).toHaveLength(3);
    expect(result.skippedRows).toEqual([
      {
        rowNumber: 8,
        reason: 'missing_completed_time',
        title: 'Incomplete task',
      },
    ]);
  });
});

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}
