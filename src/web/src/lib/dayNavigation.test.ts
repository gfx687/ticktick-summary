import { describe, expect, it } from 'vitest';

import { getNavigatedDate } from './dayNavigation';

describe('day navigation utilities', () => {
  it('skips empty dates between completed dates when moving forward', () => {
    expect(
      formatDateKey(getNavigatedDate(new Date(2026, 4, 10), ['2026-05-10', '2026-05-18'], 1, 2026)),
    ).toBe('2026-05-18');
  });

  it('skips empty dates between completed dates when moving backward', () => {
    expect(
      formatDateKey(getNavigatedDate(new Date(2026, 4, 18), ['2026-05-10', '2026-05-18'], -1, 2026)),
    ).toBe('2026-05-10');
  });

  it('moves to an empty edge date after the last completed date', () => {
    expect(formatDateKey(getNavigatedDate(new Date(2026, 4, 18), ['2026-05-10', '2026-05-18'], 1, 2026))).toBe(
      '2026-05-19',
    );
  });

  it('moves to an empty edge date before the first completed date', () => {
    expect(formatDateKey(getNavigatedDate(new Date(2026, 4, 10), ['2026-05-10', '2026-05-18'], -1, 2026))).toBe(
      '2026-05-09',
    );
  });

  it('returns from an empty edge date to the nearest completed date', () => {
    expect(formatDateKey(getNavigatedDate(new Date(2026, 4, 19), ['2026-05-10', '2026-05-18'], -1, 2026))).toBe(
      '2026-05-18',
    );
  });

  it('does not move before the selected year', () => {
    expect(formatDateKey(getNavigatedDate(new Date(2026, 0, 1), ['2026-01-01', '2026-05-18'], -1, 2026))).toBe(
      '2026-01-01',
    );
  });

  it('does not move after the selected year', () => {
    expect(formatDateKey(getNavigatedDate(new Date(2026, 11, 31), ['2026-05-10', '2026-12-31'], 1, 2026))).toBe(
      '2026-12-31',
    );
  });

  it('ignores completed dates outside the selected year', () => {
    expect(formatDateKey(getNavigatedDate(new Date(2026, 11, 31), ['2026-12-31', '2027-01-02'], 1, 2026))).toBe(
      '2026-12-31',
    );
  });
});

function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}
