import { Calendar, Check, ListChecks, Pencil, Trash2 } from 'lucide-react';
import {
  CATEGORY_COLORS,
  PRIORITY_META,
  STATUS_META,
  STATUS_ORDER,
} from '../constants/taskMeta';
import type { Task, TaskStatus } from '../types/task';
import { formatDueDate, isTaskOverdue } from '../utils/taskUtils';

interface TaskListViewProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onChangeStatus: (id: string, status: TaskStatus) => void;
}

export function TaskListView({
  tasks,
  onEdit,
  onDelete,
  onToggleComplete,
  onChangeStatus,
}: TaskListViewProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/80 text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
              <th className="py-3 pr-2 pl-4">Vazifa</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">Muhimlik</th>
              <th className="px-3 py-3">Kategoriya</th>
              <th className="px-3 py-3">Muddat</th>
              <th className="py-3 pr-4 pl-2 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {tasks.map((task) => {
              const isDone = task.status === 'done';
              const priorityMeta = PRIORITY_META[task.priority];
              const categoryColor = CATEGORY_COLORS[task.category];
              const overdue = isTaskOverdue(task);
              const dueInfo = formatDueDate(task.dueDate);
              const completedSub = task.subtasks.filter((s) => s.completed).length;

              return (
                <tr
                  key={task.id}
                  className="group transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                >
                  <td className="max-w-md py-3.5 pr-2 pl-4">
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => onToggleComplete(task.id)}
                        aria-label={isDone ? 'Bajarilmagan deb belgilash' : 'Bajarildi deb belgilash'}
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                          isDone
                            ? 'border-emerald-500 bg-emerald-500 text-white'
                            : 'border-slate-300 bg-white text-transparent hover:border-indigo-500 dark:border-slate-600 dark:bg-slate-800'
                        }`}
                      >
                        <Check className="h-3 w-3 stroke-[3]" />
                      </button>
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onEdit(task)}
                          className={`text-left text-sm font-semibold transition ${
                            isDone
                              ? 'text-slate-400 line-through dark:text-slate-500'
                              : 'text-slate-900 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400'
                          }`}
                        >
                          {task.title}
                        </button>
                        {task.description && (
                          <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                            {task.description}
                          </p>
                        )}
                        {task.subtasks.length > 0 && (
                          <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                            <ListChecks className="h-3 w-3" />
                            {completedSub}/{task.subtasks.length} qism
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-3.5 whitespace-nowrap">
                    <select
                      aria-label="Status"
                      value={task.status}
                      onChange={(e) => onChangeStatus(task.id, e.target.value as TaskStatus)}
                      className={`cursor-pointer rounded-full border px-2.5 py-1 text-xs font-medium outline-none ${STATUS_META[task.status].badgeClass}`}
                    >
                      {STATUS_ORDER.map((st) => (
                        <option
                          key={st}
                          value={st}
                          className="bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100"
                        >
                          {STATUS_META[st].label}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-3 py-3.5 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${priorityMeta.badgeClass}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${priorityMeta.dotColor}`} />
                      {priorityMeta.label}
                    </span>
                  </td>

                  <td className="px-3 py-3.5 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${categoryColor}`}
                    >
                      {task.category}
                    </span>
                  </td>

                  <td className="px-3 py-3.5 whitespace-nowrap">
                    {dueInfo.text ? (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium ${
                          overdue
                            ? 'text-rose-600 dark:text-rose-400'
                            : dueInfo.isToday
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        {overdue ? `${dueInfo.text} (kechikkan)` : dueInfo.text}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>

                  <td className="py-3.5 pr-4 pl-2 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(task)}
                        title="Tahrirlash"
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(task.id)}
                        title="O'chirish"
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
