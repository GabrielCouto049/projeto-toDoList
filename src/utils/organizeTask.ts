/**
 * Responsável por organizar coleções de tarefas.
 * Fornece tipos e funções para filtrar e ordenar tarefas
 * de acordo com os critérios selecionados pelo usuário.
 */

import type {
  Category,
  Priority,
  Task,
  TaskStatus,
} from "../types/taskTypes";
import getTaskStatus from "./getTaskStatus";

// ========== TIPOS ==========

type Filters =
  | {
      by: "priority";
      arg: Priority;
    }
  | {
      by: "category";
      arg: Category;
    }
  | {
      by: "status";
      arg: TaskStatus;
    }
  | {
      by: "none";
      arg: null;
    };

interface SortMethod {
  criteria: "alpha" | "date";
  direction: "up" | "down";
}

// ========== FILTRAGEM ==========

const filterTasks = (
  arr: Task[],
  filter: Filters,
  search: string,
): Task[] => {
  let result;

  switch (filter.by) {
    case "category":
      result = arr.filter((task) => task.category === filter.arg);
      break;

    case "priority":
      result = arr.filter((task) => task.priority === filter.arg);
      break;

    case "status":
      result = arr.filter((task) => getTaskStatus(task) === filter.arg);
      break;

    default:
      result = arr;
  }

  return search !== ""
    ? result.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()),
      )
    : result;
};

// ========== ORDENAÇÃO ==========

const sortTasks = (arr: Task[], method: SortMethod): Task[] => {
  const result = [...arr];

  switch (method.criteria) {
    case "alpha":
      return result.sort((a, b) =>
        method.direction === "down"
          ? a.title.localeCompare(b.title)
          : b.title.localeCompare(a.title),
      );

    case "date":
      return result.sort((a, b) => {
        const dateA = a.startDate?.getTime() ?? 0;
        const dateB = b.startDate?.getTime() ?? 0;

        return method.direction === "down"
          ? dateA - dateB
          : dateB - dateA;
      });

    default:
      return result;
  }
};

// ========== EXPORTAÇÕES ==========

export { type Filters, type SortMethod, filterTasks, sortTasks };