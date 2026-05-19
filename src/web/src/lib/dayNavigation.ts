export function getNavigatedDate(
  currentDate: Date,
  completedDateKeys: string[],
  dayOffset: number,
  year: number,
): Date {
  const direction = Math.sign(dayOffset);

  if (direction === 0) {
    return new Date(currentDate);
  }

  const currentDateKey = formatDateKey(currentDate);
  const firstDateKey = `${year}-01-01`;
  const lastDateKey = `${year}-12-31`;
  const sortedDateKeys = [...new Set(completedDateKeys)]
    .filter((dateKey) => dateKey >= firstDateKey && dateKey <= lastDateKey)
    .sort();
  const targetDateKey =
    direction > 0
      ? sortedDateKeys.find((dateKey) => dateKey > currentDateKey)
      : findPreviousDateKey(sortedDateKeys, currentDateKey);

  if (targetDateKey) {
    return parseDateKey(targetDateKey);
  }

  const edgeDate = new Date(currentDate);
  edgeDate.setDate(edgeDate.getDate() + direction);

  if (edgeDate.getFullYear() !== year) {
    return new Date(currentDate);
  }

  return edgeDate;
}

function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey: string): Date {
  const [year = '0', month = '1', day = '1'] = dateKey.split('-');
  return new Date(Number(year), Number(month) - 1, Number(day));
}

function findPreviousDateKey(sortedDateKeys: string[], currentDateKey: string): string | undefined {
  for (let index = sortedDateKeys.length - 1; index >= 0; index -= 1) {
    const dateKey = sortedDateKeys[index];

    if (dateKey && dateKey < currentDateKey) {
      return dateKey;
    }
  }

  return undefined;
}
