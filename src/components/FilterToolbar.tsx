import type { RefObject } from 'react';
import { ArrowUpDown, LayoutGrid, List, Search, X } from 'lucide-react';
import { CATEGORIES, PRIORITY_META, STATUS_META, STATUS_ORDER } from '../constants/taskMeta';
import type { SortOption, TaskCategory, TaskFilters, TaskPriority, TaskStatus, ViewMode } from '../types/task';

interface FilterToolbarProps {
  filters: TaskFilters;
  viewMode: ViewMode;
  totalFiltered: number;
  totalAll: number;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onChangeFilters: (patch: Partial<TaskFilters>) => void;
  onResetFilters: () => void;
  onChangeViewMode: (mode: ViewMode) => void;
}

export function FilterToolbar({
  filters,
  viewMode,
  totalFiltered,
  totalAll,
  searchInputRef,
  onChangeFilters,
  onResetFilters,
  onChangeViewMode,
}: FilterToolbarProps) {
  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.status !== 'all' ||
    filters.priority !== 'all' ||
    filters.category !== 'all';

  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 lg:max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            ref={searchInputRef}
            type="text"
            value={filters.search}
            onChange={(e) => onChangeFilters({ search: e.target.value })}
            placeholder="Vazifalarni qidirish... (nomi, tavsifi, ichki band)"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pr-14 pl-10 text-sm text-slate-900 placeholder-slate-400 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-800"
          />
          {filters.search ? (
            <button
              type="button"
              onClick={() => onChangeFilters({ search: '' })}
              aria-label="Qidiruvni tozalash"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 dark:border-slate-700 dark:bg-slate-900 sm:inline-block">
              /
            </kbd>
          )}
        </div>

        {/* Filter Selects + View Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status */}
          <select
            aria-label="Status bo'yicha filtrlash"
            value={filters.status}
            onChange={(e) => onChangeFilters({ status: e.target.value as TaskStatus | 'all' })}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition outline-none hover:border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">Barcha statuslar</option>
            {STATUS_ORDER.map((status) => (
              <option key={status} value={status}>
                {STATUS_META[status].label}
              </option>
            ))}
          </select>

          {/* Priority */}
          <select
            aria-label="Muhimlik bo'yicha filtrlash"
            value={filters.priority}
            onChange={(e) => onChangeFilters({ priority: e.target.value as TaskPriority | 'all' })}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition outline-none hover:border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">Barcha muhimlik</option>
            {(['high', 'medium', 'low'] as TaskPriority[]).map((p) => (
              <option key={p} value={p}>
                {PRIORITY_META[p].label}
              </option>
            ))}
          </select>

          {/* Category */}
          <select
            aria-label="Kategoriya bo'yicha filtrlash"
            value={filters.category}
            onChange={(e) => onChangeFilters({ category: e.target.value as TaskCategory | 'all' })}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition outline-none hover:border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">Barcha kategoriyalar</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* Sort */}
          <div className="relative flex items-center">
            <ArrowUpDown className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
            <select
              aria-label="Saralash"
              value={filters.sortBy}
              onChange={(e) => onChangeFilters({ sortBy: e.target.value as SortOption })}
              className="rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs font-medium text-slate-700 transition outline-none hover:border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="newest">Yangi qo'shilgan</option>
              <option value="priority">Muhimlik bo'yicha</option>
              <option value="dueDate">Muddat bo'yicha</option>
            </select>
          </div>

          {/* View mode toggle */}
          <div
            role="group"
            aria-label="Ko'rinish rejimi"
            className="ml-auto flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-0.5 dark:border-slate-700/80 dark:bg-slate-800"
          >
            <button
              type="button"
              onClick={() => onChangeViewMode('board')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                viewMode === 'board'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Doska</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('list')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                viewMode === 'list'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>Ro'yxat</span>
            </button>
          </div>
        </div>
      </div>

      {/* Active filter summary strip */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800">
          <span className="text-slate-500 dark:text-slate-400">
            Natija:{' '}
            <strong className="font-semibold text-slate-800 dark:text-slate-200">
              {totalFiltered}
            </strong>{' '}
            / {totalAll} ta vazifa ko'rsatilmoqda
          </span>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-medium text-indigo-600 transition hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-500/10"
          >
            <X className="h-3.5 w-3.5" />
            <span>Filtrlarni tozalash</span>
          </button>
        </div>
      )}
    </section>
  );
}
