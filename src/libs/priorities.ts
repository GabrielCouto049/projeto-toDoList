import type { Priority } from "../types/taskTypes";

export const priorities: Record<Priority, {color: string, label: string}> = {
  "1": {color: "text-emerald-500", label: "Muito baixa"},
  "2": {color: "text-blue-500", label: "Baixa"},
  "3": {color: "text-yellow-500", label: "Média"},
  "4": {color: "text-orange-500", label: "Alta"},
  "5": {color: "text-red-500", label: "Urgente"}
}
