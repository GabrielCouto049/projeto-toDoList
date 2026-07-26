import { useEffect, useState } from "react";

import useAppContext from "../context/useAppContext";
import parseDate from "../utils/parseDate";
import { validateTask } from "../utils/validateTask";

import { CATEGORIES } from "../types/taskTypes";

import Modal from "./Modal";
import DateField from "./formComponents/DateField";
import ErrorElement from "./formComponents/ErrorElement";
import RangeInput from "./formComponents/RangeInput";
import SelectField from "./formComponents/SelectField";
import TextField from "./formComponents/TextField";

export default function TaskForm(): React.ReactElement | null {
  const { taskForm, setTaskForm, errors, setErrors, addTask, updateTask } =
    useAppContext();

  const [calendarOpen, setCalendarOpen] = useState<
    "start" | "deadline" | "none"
  >("none");

  useEffect(() => {
    setErrors({ title: [], priority: [], category: [], date: [] });
  }, [taskForm, setErrors]);

  if (!taskForm) return null;

  const { task, mode, editingTaskId } = taskForm;

  function updateDraft(changes: Partial<typeof task>) {
    setTaskForm((prev) => {
      if (!prev) return null;

      return {
        ...prev,
        task: {
          ...prev.task,
          ...changes,
        },
      };
    });
  }

  return (
    <Modal>
      <form className="space-y-5">
        <TextField
          id="textField"
          label="Título"
          value={task.title}
          placeholder="Título da sua tarefa"
          onChange={(title) => updateDraft({ title })}
        />

        {errors.title.length > 0 && <ErrorElement messages={errors.title} />}

        <RangeInput
          id="rangeInput"
          label="Prioridade"
          value={task.priority}
          onChange={(priority) => updateDraft({ priority })}
        />

        {errors.priority.length > 0 && (
          <ErrorElement messages={errors.priority} />
        )}

        <SelectField
          id="selectInput"
          label="Categoria"
          value={task.category}
          options={Object.values(CATEGORIES)}
          onChange={(category) => updateDraft({ category })}
        />

        {errors.category.length > 0 && (
          <ErrorElement messages={errors.category} />
        )}

        <h3 className="font-bold font-accent text-primary-700 dark:text-primary-300 mt-8 mb-4">
          Período
        </h3>

        <div className="space-y-3">
          <DateField
            id="startDateField"
            label="Data Inicial"
            value={task.startDate}
            onChange={(field, value) =>
              updateDraft({
                startDate: {
                  ...task.startDate,
                  [field]: value,
                },
              })
            }
            calendarOpen={calendarOpen === "start"}
            onToggleCalendar={() =>
              setCalendarOpen((prev) => (prev === "start" ? "none" : "start"))
            }
            calendarSelected={parseDate(task.startDate)}
            onCalendarChange={(date) => {
              if (!date) return;

              updateDraft({
                startDate: {
                  day: String(date.getDate()).padStart(2, "0"),
                  month: String(date.getMonth() + 1).padStart(2, "0"),
                  year: String(date.getFullYear()),
                },
              });
            }}
          />

          <DateField
            id="deadlineDateField"
            label="Prazo"
            value={task.deadline}
            onChange={(field, value) =>
              updateDraft({
                deadline: {
                  ...task.deadline,
                  [field]: value,
                },
              })
            }
            calendarOpen={calendarOpen === "deadline"}
            onToggleCalendar={() =>
              setCalendarOpen((prev) =>
                prev === "deadline" ? "none" : "deadline",
              )
            }
            calendarSelected={parseDate(task.deadline)}
            onCalendarChange={(date) => {
              if (!date) return;

              updateDraft({
                deadline: {
                  day: String(date.getDate()).padStart(2, "0"),
                  month: String(date.getMonth() + 1).padStart(2, "0"),
                  year: String(date.getFullYear()),
                },
              });
            }}
          />
        </div>

        {errors.date.length > 0 && <ErrorElement messages={errors.date} />}

        <button
          type="button"
          className="w-full primary-button"
          onClick={() => {
            if (mode === "adding") {
              addTask();
            } else {
              const validationErrors = validateTask(task, "editing");
              const hasErrors = Object.values(validationErrors).flat().length > 0;

              if (hasErrors) {
                setErrors(validationErrors);
                return;
              }

              updateTask(editingTaskId!, {
                title: task.title,
                category: task.category,
                priority: task.priority,
                startDate: parseDate(task.startDate),
                deadline: parseDate(task.deadline),
              });
            }
          }}
        >
          {mode === "adding" ? "Adicionar tarefa" : "Salvar alterações"}
        </button>
      </form>
    </Modal>
  );
}
