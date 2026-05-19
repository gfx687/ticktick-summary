import type { CompletedTask } from '../types/ticktick';

export interface DayTaskRow {
  task: CompletedTask;
  depth: number;
  treePrefix?: string;
  parentTitle?: string;
  parentVisible: boolean;
}

export function buildDayTaskRows(tasks: CompletedTask[]): DayTaskRow[] {
  const sortedTasks = [...tasks].sort(compareTasksByCompletion);
  const tasksBySourceId = new Map(sortedTasks.flatMap((task) => (task.sourceTaskId ? [[task.sourceTaskId, task]] : [])));
  const childrenByParentId = sortedTasks.reduce<Map<string, CompletedTask[]>>((groups, task) => {
    if (!task.parentId || !tasksBySourceId.has(task.parentId)) {
      return groups;
    }

    const children = groups.get(task.parentId) ?? [];
    groups.set(task.parentId, [...children, task]);
    return groups;
  }, new Map());
  const visitedTaskIds = new Set<string>();
  const rows: DayTaskRow[] = [];

  sortedTasks.forEach((task) => {
    if (visitedTaskIds.has(task.id) || (task.parentId && tasksBySourceId.has(task.parentId))) {
      return;
    }

    appendTaskRows({
      task,
      depth: task.parentId ? 1 : 0,
      treePrefix: task.parentId ? '└─' : undefined,
      parentVisible: false,
      childrenByParentId,
      visitedTaskIds,
      rows,
    });
  });

  return rows;
}

function appendTaskRows({
  task,
  depth,
  treePrefix,
  parentVisible,
  childrenByParentId,
  visitedTaskIds,
  rows,
}: {
  task: CompletedTask;
  depth: number;
  treePrefix?: string;
  parentVisible: boolean;
  childrenByParentId: Map<string, CompletedTask[]>;
  visitedTaskIds: Set<string>;
  rows: DayTaskRow[];
}) {
  visitedTaskIds.add(task.id);
  rows.push({
    task,
    depth,
    treePrefix,
    parentTitle: task.parentTitle,
    parentVisible,
  });

  const children = task.sourceTaskId ? (childrenByParentId.get(task.sourceTaskId) ?? []) : [];

  children.forEach((child, index) => {
    appendTaskRows({
      task: child,
      depth: depth + 1,
      treePrefix: index === children.length - 1 ? '└─' : '├─',
      parentVisible: true,
      childrenByParentId,
      visitedTaskIds,
      rows,
    });
  });
}

function compareTasksByCompletion(firstTask: CompletedTask, secondTask: CompletedTask): number {
  const firstCompletedAt = new Date(firstTask.completedAt).getTime();
  const secondCompletedAt = new Date(secondTask.completedAt).getTime();

  if (firstCompletedAt !== secondCompletedAt) {
    return firstCompletedAt - secondCompletedAt;
  }

  return firstTask.sourceRowNumber - secondTask.sourceRowNumber;
}
