import { useState, type DragEvent } from 'react';
import { Inbox, Plus } from 'lucide-react';
import { STATUS_META, STATUS_ORDER } from '../constants/taskMeta';
import type { Task, TaskStatus } from '../types/task';
import { TaskCard } from './TaskCard';

interface KanbanBoardProps {
  tasks: Task[];
  onAddWithStatus: (status: TaskStatus) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onChangeStatus: (id: string, status: TaskStatus) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
}

export function KanbanBoard({
  tasks,
  onAddWithStatus,
  onEdit,
  onDelete,
  onToggleComplete,
  onChangeStatus,
  onToggleSubtask,
}: KanbanBoardProps) {
  const [dragOverColumn, setDragOverColumn] = useState<TaskStatus | null>(null);

  const handleDragStart = (e: DragEvent<HTMLElement>, taskId: string) => {
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>, status: TaskStatus) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverColumn !== status) {
      setDragOverColumn(status);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, targetStatus: TaskStatus) => {
    e.preventDefault();
    setDragOverColumn(null);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onChangeStatus(taskId, targetStatus);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
      {STATUS_ORDER.map((status) => {
        const meta = STATUS_META[status];
        const columnTasks = tasks.filter((t) => t.status === status);
        const isDragTarget = dragOverColumn === status;

        return (
          <div
            key={status}
            onDragOver={(e) => handleDragOver(e, status)}
            onDragLeave={() => setDragOverColumn((prev) => (prev === status ? null : prev))}
            onDrop={(e) => handleDrop(e, status)}
            className={`flex min-h-[340px] flex-col rounded-2xl border border-t-4 bg-slate-100/70 p-3.5 transition-all dark:bg-slate-900/50 ${
              meta.columnBorder
            } ${
              isDragTarget
                ? 'border-indigo-400 bg-indigo-50/70 ring-2 ring-indigo-500/30 dark:border-indigo-500 dark:bg-indigo-950/30'
                : 'border-slate-200/80 dark:border-slate-800/80'
            }`}
          >
            {/* Column Header */}
            <div className="mb-3 flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${meta.dotColor}`} />
                <h2 className="font-display text-sm font-bold text-slate-800 dark:text-slate-100">
                  {meta.label}
                </h2>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-semibold text-slate-600 shadow-2xs dark:bg-slate-800 dark:text-slate-300">
                  {columnTasks.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onAddWithStatus(status)}
                title={`"${meta.label}" ustuniga vazifa qo'shish`}
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-white hover:text-indigo-600 hover:shadow-2xs dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Cards Stack */}
            <div className="flex flex-1 flex-col gap-3">
              {columnTasks.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300/80 p-6 text-center dark:border-slate-700/70">
                  <Inbox className="mb-2 h-6 w-6 text-slate-300 dark:text-slate-600" />
                  <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                    Vazifa yo'q
                  </p>
                  <button
                    type="button"
                    onClick={() => onAddWithStatus(status)}
                    className="mt-2 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    + Qo'shish
                  </button>
                </div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onToggleComplete={onToggleComplete}
                    onChangeStatus={onChangeStatus}
                    onToggleSubtask={onToggleSubtask}
                    onDragStart={handleDragStart}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
