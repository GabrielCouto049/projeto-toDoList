// ========== CATEGORIAS ==========

export const CATEGORIES = {
  WORK: "Trabalho",
  STUDY: "Estudos",
  PERSONAL: "Pessoal",
  HEALTH: "Saúde",
  EXERCISE: "Exercícios",
  FINANCE: "Finanças",
  SHOPPING: "Compras",
  HOME: "Casa",
  CLEANING: "Limpeza",
  FOOD: "Alimentação",
  LEISURE: "Lazer",
  READING: "Leitura",
  PROJECTS: "Projetos",
  PROGRAMMING: "Programação",
  MEETINGS: "Reuniões",
  COLLEGE: "Faculdade",
  FAMILY: "Família",
  FRIENDS: "Amigos",
  TRAVEL: "Viagem",
  HOBBIES: "Hobbies",
  DOCUMENTATION: "Documentação",
  MAINTENANCE: "Manutenção",
  GOALS: "Metas",
  ROUTINE: "Rotina",
  OTHER: "Outros",
} as const;

// ========== TIPOS ==========

export type DraftDateValue = {
  day: string;
  month: string;
  year: string;
};

export type Category = (typeof CATEGORIES)[keyof typeof CATEGORIES];

export type Priority = 1 | 2 | 3 | 4 | 5;

export type TaskStatus =
  | "upcoming"
  | "overdue"
  | "inProgress"
  | "completed"
  | "notDated";

// ========== INTERFACES ==========

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  category: Category;
  startDate?: Date;
  deadline?: Date;
  completed: boolean;
}

export interface DraftTask {
  title: string;
  priority: Priority;
  category: Category;
  startDate: DraftDateValue;
  deadline: DraftDateValue;
}