import { useState, type DragEvent } from 'react';
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  GripVertical,
  ListChecks,
  Pencil,
  Trash2,
} from 'lucide-react';
import {
  CATEGORY_COLORS,
  PRIORITY_META,
  STATUS_META,
  STATUS_ORDER,
} from '../constants/taskMeta';
import type { Task, TaskStatus } from '../types/task';
import { formatDueDate, isTaskOverdue } from '../utils/taskUtils';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onChangeStatus: (id: string, status: TaskStatus) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
  onDragStart: (e: DragEvent<HTMLElement>, taskId: string) => void;
}

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onToggleComplete,
  onChangeStatus,
  onToggleSubtask,
  onDragStart,
}: TaskCardProps) {
  const [subtasksExpanded, setSubtasksExpanded] = useState(false);

  const priorityMeta = PRIORITY_META[task.priority];
  const categoryColor = CATEGORY_COLORS[task.category];
  const overdue = isTaskOverdue(task);
  const dueInfo = formatDueDate(task.dueDate);
  const isDone = task.status === 'done';

  const completedSubtasks = task.subtasks.filter((s) => s.completed).length;
  const totalSubtasks = task.subtasks.length;
  const subtaskProgress =
    totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  return (
    <article
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      className={`group relative rounded-2xl border bg-white p-4 shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md active:cursor-grabbing dark:bg-slate-900 dark:hover:border-slate-700 ${
        isDone
          ? 'border-slate-200/70 opacity-85 dark:border-slate-800/80'
          : 'border-slate-200/90 dark:border-slate-800'
      }`}
    >
      {/* Top Row: Badges + Actions */}
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${priorityMeta.badgeClass}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${priorityMeta.dotColor}`} />
            {priorityMeta.label}
          </span>
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${categoryColor}`}
          >
            {task.category}
          </span>
        </div>

        <div className="flex items-center gap-0.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100">
          <button
            type="button"
            onClick={() => onEdit(task)}
            title="Tahrirlash"
            aria-label="Vazifani tahrirlash"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            title="O'chirish"
            aria-label="Vazifani o'chirish"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
          <span
            className="hidden cursor-grab p-1 text-slate-300 dark:text-slate-600 sm:inline-flex"
            title="Sudrab o'tkazish"
          >
            <GripVertical className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* Title + Complete Checkbox */}
      <div className="flex items-start gap-2.5">
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          aria-label={isDone ? 'Bajarilmagan deb belgilash' : 'Bajarildi deb belgilash'}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
            isDone
              ? 'border-emerald-500 bg-emerald-500 text-white'
              : 'border-slate-300 bg-white text-transparent hover:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:hover:border-indigo-400'
          }`}
        >
          <Check className="h-3 w-3 stroke-[3]" />
        </button>

        <div className="min-w-0 flex-1">
          <h3
            onClick={() => onEdit(task)}
            className={`cursor-pointer text-sm font-semibold leading-snug transition ${
              isDone
                ? 'text-slate-400 line-through dark:text-slate-500'
                : 'text-slate-900 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400'
            }`}
          >
            {task.title}
          </h3>

          {task.description && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {task.description}
            </p>
          )}
        </div>
      </div>

      {/* Subtasks progress & collapsible checklist */}
      {totalSubtasks > 0 && (
        <div className="mt-3 rounded-xl bg-slate-50/90 p-2.5 dark:bg-slate-800/60">
          <button
            type="button"
            onClick={() => setSubtasksExpanded((prev) => !prev)}
            className="flex w-full items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300"
          >
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ListChecks className="h-3.5 w-3.5 text-indigo-500" />
              <span>
                {completedSubtasks}/{totalSubtasks} qism
              </span>
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
              {subtaskProgress}%
              {subtasksExpanded ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" />
              )}
            </span>
          </button>

          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${subtaskProgress}%` }}
            />
          </div>

          {subtasksExpanded && (
            <ul className="mt-2.5 space-y-1.5 border-t border-slate-200/70 pt-2 dark:border-slate-700/70">
              {task.subtasks.map((sub) => (
                <li key={sub.id}>
                  <label className="flex cursor-pointer items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={sub.completed}
                      onChange={() => onToggleSubtask(task.id, sub.id)}
                      className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span
                      className={
                        sub.completed
                          ? 'text-slate-400 line-through dark:text-slate-500'
                          : 'text-slate-700 dark:text-slate-200'
                      }
                    >
                      {sub.title}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Footer: Due date + Quick Status Switch */}
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800/80">
        {dueInfo.text ? (
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium ${
              overdue
                ? 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400'
                : dueInfo.isToday
                  ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
                  : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Calendar className="h-3 w-3" />
            <span>{overdue ? `${dueInfo.text} (kechikkan)` : dueInfo.text}</span>
          </span>
        ) : (
          <span className="text-[11px] text-slate-400 dark:text-slate-500">Muddatsiz</span>
        )}

        <select
          aria-label="Statusni o'zgartirish"
          value={task.status}
          onChange={(e) => onChangeStatus(task.id, e.target.value as TaskStatus)}
          className={`cursor-pointer rounded-lg border px-2 py-0.5 text-[11px] font-medium outline-none transition ${STATUS_META[task.status].badgeClass}`}
        >
          {STATUS_ORDER.map((st) => (
            <option key={st} value={st} className="bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100">
              {STATUS_META[st].shortLabel}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}
