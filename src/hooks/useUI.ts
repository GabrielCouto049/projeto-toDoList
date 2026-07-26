import { useState } from "react";
import type { Task } from "../types/taskTypes";

export default function useUI() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [actionsOpen, setActionsOpen] = useState<boolean>(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState<boolean>(false);
  const [filtersMenu, setFiltersMenu] = useState<boolean>(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  function changeMode(): void {
    document.documentElement.classList.toggle("dark");
    setIsDarkMode((prev) => !prev)
  }

  return {
    isDarkMode,
    changeMode,
    actionsOpen, setActionsOpen,
    deleteConfirmOpen, setDeleteConfirmOpen,
    filtersMenu, setFiltersMenu,
    selectedTask, setSelectedTask,
  };
}
