import type { DraftTask } from "../types/taskTypes";

export const createEmptyTask = (): DraftTask => ({
  title: "",
  category: "Outros",
  priority: 1,
  // ### TO FIX ### //
  startDate: {
    day: String(new Date().getDate()),
    month: String(new Date().getMonth()+1),
    year: String(new Date().getFullYear()),
  },
  deadline: (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return {
      day: String(d.getDate()),
      month: String(d.getMonth() + 1),
      year: String(d.getFullYear()),
    };
  })(),
});