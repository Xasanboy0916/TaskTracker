import { useState, type FormEvent } from 'react';
import { Plus, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, PRIORITY_META } from '../constants/taskMeta';
import type { TaskCategory, TaskInput, TaskPriority } from '../types/task';

interface QuickAddBarProps {
  onQuickAdd: (input: TaskInput) => void;
  onOpenDetailedModal: (initialTitle: string) => void;
}

export function QuickAddBar({ onQuickAdd, onOpenDetailedModal }: QuickAddBarProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [category, setCategory] = useState<TaskCategory>('Ish');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    onQuickAdd({
      title: trimmed,
      description: '',
      status: 'todo',
      priority,
      category,
      dueDate: '',
      subtasks: [],
    });
    setTitle('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-xs transition focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-500/15 dark:border-slate-800 dark:bg-slate-900/90 sm:flex-row sm:items-center"
    >
      <div className="flex flex-1 items-center gap-2.5 px-2">
        <Plus className="h-4 w-4 shrink-0 text-indigo-500" />
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tezkor vazifa qo'shish... (masalan: Hisobotni tekshirish)"
          className="w-full bg-transparent py-1.5 text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-slate-100 dark:placeholder-slate-500"
        />
      </div>

      <div className="flex flex-wrap items-center justify-end gap-1.5 border-t border-slate-100 pt-2 dark:border-slate-800 sm:border-t-0 sm:pt-0">
        <select
          aria-label="Tezkor muhimlik"
          value={priority}
          onChange={(e) => setPriority(e.target.value as TaskPriority)}
          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {(['high', 'medium', 'low'] as TaskPriority[]).map((p) => (
            <option key={p} value={p}>
              {PRIORITY_META[p].label}
            </option>
          ))}
        </select>

        <select
          aria-label="Tezkor kategoriya"
          value={category}
          onChange={(e) => setCategory(e.target.value as TaskCategory)}
          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => onOpenDetailedModal(title.trim())}
          title="Batafsil sozlamalar bilan ochish"
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Batafsil</span>
        </button>

        <button
          type="submit"
          disabled={!title.trim()}
          className="rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          Qo'shish
        </button>
      </div>
    </form>
  );
}
