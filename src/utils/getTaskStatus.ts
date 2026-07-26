/**
 * Determina o status atual de uma tarefa com base em suas datas
 * e no estado de conclusão.
 * Retorna se a tarefa está concluída, em andamento, futura,
 * atrasada ou sem datas definidas.
 */

import type { Task, TaskStatus } from "../types/taskTypes";

export default function getTaskStatus(task: Task): TaskStatus {
  // ========== TAREFA CONCLUÍDA ==========

  if (task.completed) {
    return "completed";
  }

  // ========== NORMALIZAÇÃO DAS DATAS ==========

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const startDate = task.startDate ? new Date(task.startDate) : null;
  const deadline = task.deadline ? new Date(task.deadline) : null;

  if (startDate) {
    startDate.setHours(0, 0, 0, 0);
  }

  if (deadline) {
    deadline.setHours(23, 59, 59, 999);
  }

  // ========== VERIFICA TAREFA ATRASADA ==========

  if (deadline && now > deadline) {
    return "overdue";
  }

  // ========== DETERMINA O STATUS PELAS DATAS ==========

  if (startDate && deadline) {
    if (now >= startDate && now <= deadline) {
      return "inProgress";
    } else if (now < startDate) {
      return "upcoming";
    }
  } else if (startDate) {
    if (now >= startDate) {
      return "inProgress";
    } else {
      return "upcoming";
    }
  } else if (deadline) {
    if (now <= deadline) {
      return "upcoming";
    }
  }

  // ========== TAREFA SEM DATAS ==========

  return "notDated";
}