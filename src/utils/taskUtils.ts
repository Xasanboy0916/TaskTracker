import { PRIORITY_META } from '../constants/taskMeta';
import type { Task, TaskFilters, TaskStats } from '../types/task';

const MONTHS_UZ = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function isTaskOverdue(task: Task): boolean {
  if (!task.dueDate || task.status === 'done') return false;
  return task.dueDate < getTodayIso();
}

export function formatDueDate(dueDate: string): { text: string; isToday: boolean } {
  if (!dueDate) return { text: '', isToday: false };

  const today = getTodayIso();
  if (dueDate === today) return { text: 'Bugun', isToday: true };

  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  if (dueDate === tomorrowDate.toISOString().slice(0, 10)) {
    return { text: 'Ertaga', isToday: false };
  }

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  if (dueDate === yesterdayDate.toISOString().slice(0, 10)) {
    return { text: 'Kecha', isToday: false };
  }

  const [, month, day] = dueDate.split('-').map(Number);
  const monthLabel = MONTHS_UZ[(month ?? 1) - 1] ?? '';
  return { text: `${day} ${monthLabel}`, isToday: false };
}

export function filterAndSortTasks(tasks: Task[], filters: TaskFilters): Task[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    if (filters.status !== 'all' && task.status !== filters.status) return false;
    if (filters.priority !== 'all' && task.priority !== filters.priority) return false;
    if (filters.category !== 'all' && task.category !== filters.category) return false;

    if (query) {
      const inTitle = task.title.toLowerCase().includes(query);
      const inDesc = task.description.toLowerCase().includes(query);
      const inCat = task.category.toLowerCase().includes(query);
      const inSubtasks = task.subtasks.some((sub) => sub.title.toLowerCase().includes(query));
      if (!inTitle && !inDesc && !inCat && !inSubtasks) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sortBy === 'priority') {
      const diff = PRIORITY_META[b.priority].weight - PRIORITY_META[a.priority].weight;
      if (diff !== 0) return diff;
    }

    if (filters.sortBy === 'dueDate') {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      const diff = a.dueDate.localeCompare(b.dueDate);
      if (diff !== 0) return diff;
    }

    return b.createdAt.localeCompare(a.createdAt);
  });
}

export function computeTaskStats(tasks: Task[]): TaskStats {
  const total = tasks.length;
  let todo = 0;
  let inProgress = 0;
  let done = 0;
  let overdue = 0;

  for (const task of tasks) {
    if (task.status === 'todo') todo++;
    else if (task.status === 'in_progress') inProgress++;
    else if (task.status === 'done') done++;

    if (isTaskOverdue(task)) overdue++;
  }

  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0;
  return { total, todo, inProgress, done, overdue, completionRate };
}

export function generateId(prefix = 'id'): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
