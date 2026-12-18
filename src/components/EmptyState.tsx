import { Plus, SearchX } from 'lucide-react';

interface EmptyStateProps {
  hasAnyTasks: boolean;
  onResetFilters: () => void;
  onCreateTask: () => void;
}

export function EmptyState({
  hasAnyTasks,
  onResetFilters,
  onCreateTask,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 py-14 text-center dark:border-slate-700/80 dark:bg-slate-900/40">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
        <SearchX className="h-6 w-6" />
      </div>
      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
        {hasAnyTasks ? 'Mos vazifalar topilmadi' : "Hozircha vazifalar yo'q"}
      </h3>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        {hasAnyTasks
          ? "Qidiruv so'rovi yoki tanlangan filtrlar bo'yicha hech qanday vazifa chiqmadi. Filtrlarni tozalab ko'ring."
          : "Birinchi vazifangizni qo'shib kunlik rejalaringizni tartibga keltiring."}
      </p>
      <div className="mt-5 flex items-center gap-2.5">
        {hasAnyTasks && (
          <button
            type="button"
            onClick={onResetFilters}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Filtrlarni tozalash
          </button>
        )}
        <button
          type="button"
          onClick={onCreateTask}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-500/20 transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          <Plus className="h-3.5 w-3.5" />
          Yangi vazifa
        </button>
      </div>
    </div>
  );
}
