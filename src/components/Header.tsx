import { CheckSquare, Moon, Plus, RotateCcw, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';
import type { TaskStats } from '../types/task';

interface HeaderProps {
  stats: TaskStats;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNewTask: () => void;
  onResetDemo: () => void;
}

export function Header({
  stats,
  theme,
  onToggleTheme,
  onNewTask,
  onResetDemo,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-500/25">
            <CheckSquare className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                Vazifalar
              </h1>
              <span className="hidden rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300 sm:inline-flex">
                Task Tracker
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {stats.total} ta vazifadan {stats.done} tasi bajarildi ({stats.completionRate}%)
            </p>
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResetDemo}
            title="Namuna vazifalarni tiklash"
            className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white sm:inline-flex"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Namuna tiklash</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? "Yorug' rejimga o'tish" : "Tungi rejimga o'tish"}
            title={theme === 'dark' ? "Yorug' rejim" : 'Tungi rejim'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onNewTask}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-500/25 transition hover:bg-indigo-700 active:scale-[0.98] dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            <Plus className="h-4 w-4" />
            <span>Yangi vazifa</span>
            <kbd className="hidden rounded bg-indigo-500/60 px-1.5 py-0.5 text-[10px] font-medium text-indigo-50 dark:bg-indigo-400/30 sm:inline-block">
              N
            </kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
