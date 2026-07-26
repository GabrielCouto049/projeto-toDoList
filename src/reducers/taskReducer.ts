import type { Task } from "../types/taskTypes";

const STORAGE_KEY = "tasks";

export type TaskState = Task[];

export type TaskAction =
  | { type: "add"; payload: Task }
  | { type: "delete"; payload: string }
  | { type: "update"; payload: { id: string; params: Partial<Task> } };

export function taskReducer(
  state: TaskState,
  action: TaskAction
): TaskState {
  switch (action.type) {
    case "add":
      return [...state, action.payload];

    case "delete":
      return state.filter((task) => task.id !== action.payload);

    case "update":
      return state.map((task) =>
        task.id === action.payload.id
          ? { ...task, ...action.payload.params }
          : task
      );

    default:
      return state;
  }
}

export function loadTasksFromStorage(): Task[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed: Task[] = JSON.parse(saved);

    return parsed.map((task) => ({
      ...task,
      startDate: task.startDate
        ? new Date(task.startDate)
        : undefined,
      deadline: task.deadline
        ? new Date(task.deadline)
        : undefined,
    }));
  } catch (error) {
    console.error("Failed to load tasks from storage:", error);
    return [];
  }
}

export function saveTasksToStorage(tasks: Task[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Failed to save tasks to storage:", error);
  }
}