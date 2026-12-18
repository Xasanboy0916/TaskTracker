import { AlertCircle, CheckCircle2, Clock, Layers } from 'lucide-react';
import type { TaskStats, TaskStatus } from '../types/task';

interface StatsOverviewProps {
  stats: TaskStats;
  activeStatus: TaskStatus | 'all';
  onSelectStatus: (status: TaskStatus | 'all') => void;
}

export function StatsOverview({ stats, activeStatus, onSelectStatus }: StatsOverviewProps) {
  const cards = [
    {
      key: 'all' as const,
      label: 'Jami vazifalar',
      value: stats.total,
      sub: `${stats.todo} ta rejada`,
      icon: Layers,
      iconClass: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
      activeRing: 'ring-2 ring-indigo-500 border-indigo-400 dark:border-indigo-500',
    },
    {
      key: 'in_progress' as const,
      label: 'Jarayonda',
      value: stats.inProgress,
      sub: 'Faol bajarilmoqda',
      icon: Clock,
      iconClass: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
      activeRing: 'ring-2 ring-amber-500 border-amber-400 dark:border-amber-500',
    },
    {
      key: 'done' as const,
      label: 'Bajarilgan',
      value: stats.done,
      sub: `${stats.completionRate}% samaradorlik`,
      icon: CheckCircle2,
      iconClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
      activeRing: 'ring-2 ring-emerald-500 border-emerald-400 dark:border-emerald-500',
      showProgress: true,
    },
    {
      key: 'todo' as const,
      label: 'Rejada / Muddat',
      value: stats.todo,
      sub:
        stats.overdue > 0
          ? `${stats.overdue} ta muddati o'tgan!`
          : "Muddati o'tganlar yo'q",
      icon: AlertCircle,
      iconClass:
        stats.overdue > 0
          ? 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400'
          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
      subClass:
        stats.overdue > 0
          ? 'text-rose-600 dark:text-rose-400 font-medium'
          : 'text-slate-500 dark:text-slate-400',
      activeRing: 'ring-2 ring-slate-500 border-slate-400 dark:border-slate-500',
    },
  ];

  return (
    <section aria-label="Vazifalar statistikasi" className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const isActive = activeStatus === card.key;
        return (
          <button
            key={card.key}
            type="button"
            onClick={() => onSelectStatus(isActive && card.key !== 'all' ? 'all' : card.key)}
            className={`group rounded-2xl border bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-slate-900/90 ${
              isActive
                ? card.activeRing
                : 'border-slate-200/80 shadow-xs dark:border-slate-800'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {card.label}
                </p>
                <p className="font-display mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {card.value}
                </p>
              </div>
              <div className={`rounded-xl p-2.5 ${card.iconClass}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>

            {card.showProgress ? (
              <div className="mt-3">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${stats.completionRate}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">{card.sub}</p>
              </div>
            ) : (
              <p className={`mt-3 text-xs ${card.subClass ?? 'text-slate-500 dark:text-slate-400'}`}>
                {card.sub}
              </p>
            )}
          </button>
        );
      })}
    </section>
  );
}
