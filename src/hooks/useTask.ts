/**
 * Hook responsável pelo gerenciamento das tarefas da aplicação.
 * Centraliza o estado, as ações de CRUD, a organização das tarefas
 * e as informações derivadas utilizadas pelos componentes.
 */

import { useEffect, useState, useReducer, useMemo } from "react";
import type { DraftTask, Task } from "../types/taskTypes";
import type { FormErrors } from "../types/errorTypes";

import { validateTask } from "../utils/validateTask";
import parseDate from "../utils/parseDate";
import getTaskStatus from "../utils/getTaskStatus";

import {
	filterTasks,
	sortTasks,
	type Filters,
	type SortMethod,
} from "../utils/organizeTask";

import {
  taskReducer,
  loadTasksFromStorage,
  saveTasksToStorage,
} from "../reducers/taskReducer";
import { createEmptyTask } from "../utils/createEmptyTask";

const createEmptyErrors = (): FormErrors => ({
  title: [],
  priority: [],
  category: [],
  date: [],
});

interface TaskFormData {
  task: DraftTask,
  mode: "adding" |"editing";
  editingTaskId: string | null;
}

export default function useTask() {
	const [allTasks, dispatch] = useReducer(
		taskReducer,
    [],
    loadTasksFromStorage,
  );

  const [taskForm, setTaskForm] = useState<TaskFormData | null>(null);
	const [errors, setErrors] = useState<FormErrors>(createEmptyErrors);
	const [sortedBy, setSortedBy] = useState<SortMethod>({
		criteria: "alpha",
		direction: "down",
	});
	const [filteredBy, setFilteredBy] = useState<Filters>({
		by: "none",
		arg: null,
	});
	const [searchQuery, setSearchQuery] = useState<string>("");
	
  useEffect(() => {
    saveTasksToStorage(allTasks);
  }, [allTasks]);

	// ========== ADICIONAR TAREFA ========== //

  const addTask = (): void => {
    if (!taskForm) return;

    const errors = validateTask(taskForm.task);

    setErrors(errors);

    const hasErrors = Object.values(errors).flat().length > 0;

    if (hasErrors) {
      return;
    }

    
    const startDate = parseDate(taskForm.task.startDate);
    const deadline = parseDate(taskForm.task.deadline);

    const newTask: Task = {
      ...taskForm.task,
      id: crypto.randomUUID(),
      startDate,
      deadline,
      completed: false,
    };

    dispatch({ type: "add", payload: newTask });

    setTaskForm({...taskForm, task: createEmptyTask()});
    setErrors(createEmptyErrors());
  };

	// ========== DELETAR TAREFA ========== //

  const deleteTask = (id: string): void => {
    dispatch({ type: "delete", payload: id });
  };

	// ========== ATUALIZAR TAREFA ========== //

  const updateTask = (id: string, params: Partial<Task>): void => {
    dispatch({ type: "update", payload: { id, params } });
  };

	// ========== ORGANIZAR TAREFAS ========== //

  const organizedTasks: Task[] = useMemo(() => {
    const result = filterTasks(allTasks, filteredBy, searchQuery);
    return sortTasks(result, sortedBy);
  }, [allTasks, filteredBy, sortedBy, searchQuery]);



  const taskStatusCounter = useMemo(
    () =>
      allTasks.reduce(
        (acc, task) => {
          const status = getTaskStatus(task);

          acc[status]++;

          return acc;
        },
        {
          completed: 0,
          inProgress: 0,
          upcoming: 0,
          overdue: 0,
          notDated: 0,
        },
      ),
    [allTasks],
  );

  return {
    taskForm,
    setTaskForm,

    allTasks,
    errors,
    setErrors,

    addTask,
    deleteTask,
    updateTask,

    getTaskStatus,

    sortedBy,
    filteredBy,

    setSortedBy,
    setFilteredBy,

    organizedTasks,
    taskStatusCounter,

    searchQuery,
    setSearchQuery,
  };
}
