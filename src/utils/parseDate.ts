/**
 * Converte datas provenientes do formulário para objetos do tipo `Date`.
 * Retorna `undefined` quando a data não está completamente preenchida.
 */

import type { DraftDateValue } from "../types/taskTypes";

export default function parseDate(date: DraftDateValue): Date | undefined {
  if (!date.day.length || !date.month.length || !date.year.length) {
    return undefined;
  }

  const year = Number(date.year);
  const month = Number(date.month) - 1;
  const day = Number(date.day);

  const d = new Date(year, month, day);

  if (d.getFullYear() !== year || d.getMonth() !== month || d.getDate() !== day) {
    return undefined;
  }

  return d;
}