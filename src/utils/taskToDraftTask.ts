// utils/taskToDraftTask.ts

import type { DraftTask, Task } from "../types/taskTypes";

export default function taskToDraftTask(task: Task): DraftTask {
  return {
    title: task.title,
    category: task.category,
    priority: task.priority,

    startDate: {
      day: task.startDate
        ? String(task.startDate.getDate()).padStart(2, "0")
        : "",
      month: task.startDate
        ? String(task.startDate.getMonth() + 1).padStart(2, "0")
        : "",
      year: task.startDate
        ? String(task.startDate.getFullYear())
        : "",
    },

    deadline: {
      day: task.deadline
        ? String(task.deadline.getDate()).padStart(2, "0")
        : "",
      month: task.deadline
        ? String(task.deadline.getMonth() + 1).padStart(2, "0")
        : "",
      year: task.deadline
        ? String(task.deadline.getFullYear())
        : "",
    },
  };
}