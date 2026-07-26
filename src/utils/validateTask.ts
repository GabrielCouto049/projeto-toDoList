/**
 * Responsável por validar os dados de um rascunho de tarefa (`DraftTask`)
 * antes de convertê-lo em uma tarefa válida. Retorna os erros encontrados
 * organizados por campo do formulário.
 */

import { ERROR_TYPES, type FormErrors } from "../types/errorTypes";
import type { DraftTask } from "../types/taskTypes";
import parseDate from "./parseDate";

// ========== VALORES INICIAIS ==========

function createEmptyErrors(): FormErrors {
  return {
    title: [],
    priority: [],
    category: [],
    date: [],
  };
}

// ========== VALIDAÇÃO DE DATAS ==========

function isIncompleteDate(date: {
  day: string;
  month: string;
  year: string;
}): boolean {
  const fields = [date.day, date.month, date.year];

  const hasSomeValue = fields.some((field) => field !== "");
  const hasEmptyValue = fields.some((field) => field === "");

  return hasSomeValue && hasEmptyValue;
}

function validateDate(
  date: {
    day: string;
    month: string;
    year: string;
  },
  label: string,
  mode: "adding" | "editing" = "adding",
) {
  if (isIncompleteDate(date)) {
    return {
      type: ERROR_TYPES.INCOMPLETE_DATE,
      message: `Os campos de ${label} devem ser totalmente preenchidos`,
    };
  }

  const parsed = parseDate(date);

  if (!parsed && date.day) {
    return {
      type: ERROR_TYPES.INVALID_DATE,
      message: `${label} inválida`,
    };
  }

  if (!parsed) {
    return null;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (parsed < today && mode === "adding") {
    return {
      type: ERROR_TYPES.INVALID_DATE,
      message: `${label} não pode ser anterior a hoje`,
    };
  }

  const maxDate = new Date(today);
  maxDate.setMonth(maxDate.getMonth() + 6);

  if (parsed > maxDate) {
    return {
      type: ERROR_TYPES.INVALID_DATE,
      message: `${label} não pode ser mais de 6 meses no futuro`,
    };
  }

  return null;
}

// ========== VALIDAÇÃO DA TAREFA ==========

export function validateTask(task: DraftTask, mode: "adding" | "editing" = "adding"): FormErrors {
  const errors = createEmptyErrors();

  // ----- TÍTULO -----

  if (!task.title.trim()) {
    errors.title.push({
      type: ERROR_TYPES.REQUIRED,
      message: "O título da tarefa é obrigatório",
    });
  }

  if (task.title.length > 100) {
    errors.title.push({
      type: ERROR_TYPES.TOO_LONG,
      message: "O título deve ter no máximo 100 caracteres",
    });
  }

  // ----- DATA INICIAL -----

  const startDateError = validateDate(task.startDate, "data inicial", mode);

  if (startDateError) {
    errors.date.push(startDateError);
  }

  // ----- PRAZO -----

  const deadlineError = validateDate(task.deadline, "prazo", mode);

  if (deadlineError) {
    errors.date.push(deadlineError);
  }

  // ----- CONSISTÊNCIA ENTRE DATAS -----

  const startDate = parseDate(task.startDate);
  const deadline = parseDate(task.deadline);

  if (startDate && deadline && deadline < startDate) {
    errors.date.push({
      type: ERROR_TYPES.INVALID_DATE,
      message: "O prazo não pode ser anterior à data inicial",
    });
  }

  return errors;
}