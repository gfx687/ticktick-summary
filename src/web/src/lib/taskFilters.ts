import type { CompletedTask } from '../types/ticktick';

export const UNLISTED_LIST_NAME = 'No list';
export const UNFOLDERED_FOLDER_NAME = 'No folder';

export interface ListFilterOption {
  key: string;
  name: string;
  count: number;
}

export interface ListFilterGroup {
  folderName: string;
  options: ListFilterOption[];
  totalCount: number;
}

export function getListFilterOptions(tasks: CompletedTask[]): ListFilterOption[] {
  const counts = tasks.reduce<Map<string, ListFilterOption>>((listCounts, task) => {
    const listName = getTaskListName(task);
    const listKey = getTaskListKey(task);
    const existingOption = listCounts.get(listKey);
    listCounts.set(listKey, {
      key: listKey,
      name: listName,
      count: (existingOption?.count ?? 0) + 1,
    });
    return listCounts;
  }, new Map());

  return [...counts.values()]
    .sort((firstOption, secondOption) => firstOption.name.localeCompare(secondOption.name));
}

export function getGroupedListFilterOptions(tasks: CompletedTask[]): ListFilterGroup[] {
  const groups = tasks.reduce<Map<string, Map<string, ListFilterOption>>>((folderGroups, task) => {
    const folderName = getTaskFolderName(task);
    const listName = getTaskListName(task);
    const listKey = getTaskListKey(task);
    const listOptions = folderGroups.get(folderName) ?? new Map<string, ListFilterOption>();
    const existingOption = listOptions.get(listKey);

    listOptions.set(listKey, {
      key: listKey,
      name: listName,
      count: (existingOption?.count ?? 0) + 1,
    });
    folderGroups.set(folderName, listOptions);
    return folderGroups;
  }, new Map());

  return [...groups.entries()]
    .map(([folderName, listOptions]) => {
      const options = [...listOptions.values()].sort((firstOption, secondOption) =>
        firstOption.name.localeCompare(secondOption.name),
      );

      return {
        folderName,
        options,
        totalCount: options.reduce((total, option) => total + option.count, 0),
      };
    })
    .sort((firstGroup, secondGroup) => firstGroup.folderName.localeCompare(secondGroup.folderName));
}

export function filterTasksByLists(tasks: CompletedTask[], selectedLists: string[]): CompletedTask[] {
  if (selectedLists.length === 0) {
    return tasks;
  }

  const selectedListSet = new Set(selectedLists);
  return tasks.filter((task) => selectedListSet.has(getTaskListKey(task)));
}

export function filterTasksByCompletionYear(tasks: CompletedTask[], year: number): CompletedTask[] {
  return tasks.filter((task) => getTaskCompletionYear(task) === year);
}

export function getCompletionYears(tasks: CompletedTask[], fallbackYear: number): number[] {
  const years = new Set(tasks.map(getTaskCompletionYear).filter((year) => Number.isFinite(year) && year > 0));
  years.add(fallbackYear);

  return [...years].sort((firstYear, secondYear) => secondYear - firstYear);
}

export function getTaskListName(task: CompletedTask): string {
  return task.listName?.trim() || UNLISTED_LIST_NAME;
}

export function getTaskFolderName(task: CompletedTask): string {
  return task.folderName?.trim() || UNFOLDERED_FOLDER_NAME;
}

export function getTaskListKey(task: CompletedTask): string {
  return `${getTaskFolderName(task)}\u0000${getTaskListName(task)}`;
}

function getTaskCompletionYear(task: CompletedTask): number {
  const [year = '0'] = task.completedDate.split('-');
  return Number(year);
}
