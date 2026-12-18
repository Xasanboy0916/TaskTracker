import { useEffect } from 'react';
import { RotateCcw, X } from 'lucide-react';
import type { DeletedSnapshot } from '../hooks/useTasks';

interface UndoToastProps {
  deleted: DeletedSnapshot | null;
  onUndo: () => void;
  onDismiss: () => void;
}

export function UndoToast({ deleted, onUndo, onDismiss }: UndoToastProps) {
  useEffect(() => {
    if (!deleted) return;
    const timer = window.setTimeout(onDismiss, 6000);
    return () => window.clearTimeout(timer);
  }, [deleted, onDismiss]);

  if (!deleted) return null;

  return (
    <div className="animate-slide-up fixed right-5 bottom-5 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-sm text-white shadow-xl dark:border-slate-700 dark:bg-slate-800">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">
          "{deleted.task.title}" o'chirildi
        </p>
      </div>
      <button
        type="button"
        onClick={onUndo}
        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-indigo-500/20 px-2.5 py-1 text-xs font-semibold text-indigo-300 transition hover:bg-indigo-500/30 hover:text-white"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Bekor qilish
      </button>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Xabarni yopish"
        className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white dark:hover:bg-slate-700"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
