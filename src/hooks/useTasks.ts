import { useCallback, useEffect, useState } from 'react';
import { createSeedTasks } from '../data/seedTasks';
import type { Task, TaskInput, TaskStatus } from '../types/task';
import { generateId } from '../utils/taskUtils';

const STORAGE_KEY = 'vazifalar_task_tracker_v1';

function loadTasksFromStorage(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedTasks();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return createSeedTasks();
    return parsed;
  } catch {
    return createSeedTasks();
  }
}

export interface DeletedSnapshot {
  task: Task;
  index: number;
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasksFromStorage);
  const [lastDeleted, setLastDeleted] = useState<DeletedSnapshot | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [tasks]);

  const addTask = useCallback((input: TaskInput): Task => {
    const now = new Date().toISOString();
    const newTask: Task = {
      ...input,
      id: generateId('task'),
      createdAt: now,
      updatedAt: now,
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, []);

  const updateTask = useCallback((id: string, patch: Partial<TaskInput>) => {
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...patch, updatedAt: now } : task)),
    );
  }, []);

  const changeStatus = useCallback((id: string, status: TaskStatus) => {
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status, updatedAt: now } : task)),
    );
  }, []);

  const toggleComplete = useCallback((id: string) => {
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const nextStatus: TaskStatus = task.status === 'done' ? 'todo' : 'done';
        return { ...task, status: nextStatus, updatedAt: now };
      }),
    );
  }, []);

  const toggleSubtask = useCallback((taskId: string, subtaskId: string) => {
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        return {
          ...task,
          updatedAt: now,
          subtasks: task.subtasks.map((sub) =>
            sub.id === subtaskId ? { ...sub, completed: !sub.completed } : sub,
          ),
        };
      }),
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => {
      const idx = prev.findIndex((t) => t.id === id);
      if (idx === -1) return prev;
      setLastDeleted({ task: prev[idx], index: idx });
      return prev.filter((t) => t.id !== id);
    });
  }, []);

  const undoDelete = useCallback(() => {
    if (!lastDeleted) return;
    const { task, index } = lastDeleted;
    setTasks((prev) => {
      if (prev.some((t) => t.id === task.id)) return prev;
      const copy = [...prev];
      copy.splice(Math.min(index, copy.length), 0, task);
      return copy;
    });
    setLastDeleted(null);
  }, [lastDeleted]);

  const dismissUndo = useCallback(() => {
    setLastDeleted(null);
  }, []);

  const resetToDemo = useCallback(() => {
    setTasks(createSeedTasks());
    setLastDeleted(null);
  }, []);

  return {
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
  };
}
