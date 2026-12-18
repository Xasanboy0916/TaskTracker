import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EmptyState } from './components/EmptyState';
import { FilterToolbar } from './components/FilterToolbar';
import { Header } from './components/Header';
import { KanbanBoard } from './components/KanbanBoard';
import { QuickAddBar } from './components/QuickAddBar';
import { StatsOverview } from './components/StatsOverview';
import { TaskListView } from './components/TaskListView';
import { TaskModal } from './components/TaskModal';
import { UndoToast } from './components/UndoToast';
import { useTasks } from './hooks/useTasks';
import { useTheme } from './hooks/useTheme';
import type { Task, TaskFilters, TaskInput, TaskStatus, ViewMode } from './types/task';
import { computeTaskStats, filterAndSortTasks } from './utils/taskUtils';

const INITIAL_FILTERS: TaskFilters = {
  search: '',
  status: 'all',
  priority: 'all',
  category: 'all',
  sortBy: 'newest',
};

const VIEW_STORAGE_KEY = 'vazifalar_view_v1';

function getInitialView(): ViewMode {
  try {
    const saved = localStorage.getItem(VIEW_STORAGE_KEY);
    if (saved === 'board' || saved === 'list') return saved;
  } catch {
    // ignore
  }
  return 'board';
}

export function App() {
  const {
    tasks,
    lastDeleted,
    addTask,
    updateTask,
    changeStatus,
    toggleComplete,
    toggleSubtask,
    deleteTask,
    undoDelete,
    dismissUndo,
    resetToDemo,
  } = useTasks();

  const { theme, toggleTheme } = useTheme();

  const [filters, setFilters] = useState<TaskFilters>(INITIAL_FILTERS);
  const [viewMode, setViewMode] = useState<ViewMode>(getInitialView);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultModalStatus, setDefaultModalStatus] = useState<TaskStatus>('todo');
  const [initialModalTitle, setInitialModalTitle] = useState('');

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, viewMode);
    } catch {
      // ignore
    }
  }, [viewMode]);

  const openCreateModal = useCallback((status: TaskStatus = 'todo', title = '') => {
    setEditingTask(null);
    setDefaultModalStatus(status);
    setInitialModalTitle(title);
    setModalOpen(true);
  }, []);

  const openEditModal = useCallback((task: Task) => {
    setEditingTask(task);
    setDefaultModalStatus(task.status);
    setInitialModalTitle('');
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditingTask(null);
    setInitialModalTitle('');
  }, []);

  // Global keyboard shortcuts: '/' for search, 'n' for new task
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if (isTyping || modalOpen) return;

      if (e.key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        openCreateModal('todo');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, openCreateModal]);

  const stats = useMemo(() => computeTaskStats(tasks), [tasks]);

  const visibleTasks = useMemo(
    () => filterAndSortTasks(tasks, filters),
    [tasks, filters],
  );

  const handleChangeFilters = useCallback((patch: Partial<TaskFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  const handleSaveTask = useCallback(
    (input: TaskInput, existingId?: string) => {
      if (existingId) {
        updateTask(existingId, input);
      } else {
        addTask(input);
      }
    },
    [addTask, updateTask],
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#090d16] dark:text-slate-100">
      <Header
        stats={stats}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNewTask={() => openCreateModal('todo')}
        onResetDemo={resetToDemo}
      />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        <StatsOverview
          stats={stats}
          activeStatus={filters.status}
          onSelectStatus={(status) => handleChangeFilters({ status })}
        />

        <QuickAddBar
          onQuickAdd={(input) => addTask(input)}
          onOpenDetailedModal={(title) => openCreateModal('todo', title)}
        />

        <FilterToolbar
          filters={filters}
          viewMode={viewMode}
          totalFiltered={visibleTasks.length}
          totalAll={tasks.length}
          searchInputRef={searchInputRef}
          onChangeFilters={handleChangeFilters}
          onResetFilters={handleResetFilters}
          onChangeViewMode={setViewMode}
        />

        {visibleTasks.length === 0 && (viewMode === 'list' || tasks.length === 0 || filters.search || filters.priority !== 'all' || filters.category !== 'all' || filters.status !== 'all') ? (
          <EmptyState
            hasAnyTasks={tasks.length > 0}
            onResetFilters={handleResetFilters}
            onCreateTask={() => openCreateModal('todo')}
          />
        ) : viewMode === 'board' ? (
          <KanbanBoard
            tasks={visibleTasks}
            onAddWithStatus={(status) => openCreateModal(status)}
            onEdit={openEditModal}
            onDelete={deleteTask}
            onToggleComplete={toggleComplete}
            onChangeStatus={changeStatus}
            onToggleSubtask={toggleSubtask}
          />
        ) : (
          <TaskListView
            tasks={visibleTasks}
            onEdit={openEditModal}
            onDelete={deleteTask}
            onToggleComplete={toggleComplete}
            onChangeStatus={changeStatus}
          />
        )}
      </main>

      <TaskModal
        isOpen={modalOpen}
        editingTask={editingTask}
        defaultStatus={defaultModalStatus}
        initialTitle={initialModalTitle}
        onClose={closeModal}
        onSave={handleSaveTask}
      />

      <UndoToast
        deleted={lastDeleted}
        onUndo={undoDelete}
        onDismiss={dismissUndo}
      />
    </div>
  );
}

export default App;
