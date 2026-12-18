import type { TaskCategory, TaskPriority, TaskStatus } from '../types/task';

export const STATUS_ORDER: TaskStatus[] = ['todo', 'in_progress', 'done'];

export const STATUS_META: Record<
  TaskStatus,
  {
    label: string;
    shortLabel: string;
    description: string;
    dotColor: string;
    badgeClass: string;
    columnBorder: string;
  }
> = {
  todo: {
    label: 'Bajarilishi kerak',
    shortLabel: 'Rejada',
    description: "Hali boshlanmagan vazifalar",
    dotColor: 'bg-slate-400 dark:bg-slate-400',
    badgeClass:
      'bg-slate-100 text-slate-700 border-slate-200/80 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700',
    columnBorder: 'border-t-slate-400 dark:border-t-slate-500',
  },
  in_progress: {
    label: 'Jarayonda',
    shortLabel: 'Jarayonda',
    description: 'Hozirda bajarilayotgan ishlar',
    dotColor: 'bg-amber-500',
    badgeClass:
      'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/25',
    columnBorder: 'border-t-amber-500',
  },
  done: {
    label: 'Bajarildi',
    shortLabel: 'Bajarildi',
    description: 'Muvaffaqiyatli yakunlangan',
    dotColor: 'bg-emerald-500',
    badgeClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/25',
    columnBorder: 'border-t-emerald-500',
  },
};

export const PRIORITY_META: Record<
  TaskPriority,
  {
    label: string;
    weight: number;
    badgeClass: string;
    dotColor: string;
  }
> = {
  high: {
    label: 'Yuqori',
    weight: 3,
    badgeClass:
      'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/25',
    dotColor: 'bg-rose-500',
  },
  medium: {
    label: "O'rta",
    weight: 2,
    badgeClass:
      'bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/25',
    dotColor: 'bg-sky-500',
  },
  low: {
    label: 'Past',
    weight: 1,
    badgeClass:
      'bg-slate-100 text-slate-600 border-slate-200/80 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
    dotColor: 'bg-slate-400',
  },
};

export const CATEGORIES: TaskCategory[] = [
  'Dasturlash',
  'Dizayn',
  'Ish',
  "O'qish",
  'Shaxsiy',
];

export const CATEGORY_COLORS: Record<TaskCategory, string> = {
  Dasturlash:
    'bg-indigo-50 text-indigo-700 border-indigo-200/70 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/25',
  Dizayn:
    'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200/70 dark:bg-fuchsia-500/15 dark:text-fuchsia-300 dark:border-fuchsia-500/25',
  Ish:
    'bg-blue-50 text-blue-700 border-blue-200/70 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/25',
  "O'qish":
    'bg-teal-50 text-teal-700 border-teal-200/70 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/25',
  Shaxsiy:
    'bg-orange-50 text-orange-700 border-orange-200/70 dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-500/25',
};
