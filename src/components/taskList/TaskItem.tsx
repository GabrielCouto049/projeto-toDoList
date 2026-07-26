import {
  Calendar,
  Zap,
  Clock,
  HelpCircle,
  X,
  Circle,
  Check,
} from "lucide-react";

import type { Task, TaskStatus } from "../../types/taskTypes";
import useAppContext from "../../context/useAppContext";
import getTaskStatus from "../../utils/getTaskStatus";
import { priorities } from "../../libs/priorities";
//import { categoryIcons } from "../../libs/categoryIcons";

function getStatus(status: TaskStatus) {
  switch (status) {
    case "inProgress":
      return {
        icon: <Zap size={13} />,
        label: "Em andamento",
        style:
          "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
      };

    case "upcoming":
      return {
        icon: <Clock size={13} />,
        label: "Próxima",
        style:
          "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
      };

    case "overdue":
      return {
        icon: <X size={13} />,
        label: "Atrasada",
        style: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
      };

    case "completed":
      return {
        icon: <Check size={13} />,
        label: "Concluída",
        style:
          "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
      };

    default:
      return {
        icon: <HelpCircle size={13} />,
        label: "Sem data",
        style:
          "bg-primary-100 text-primary-500 dark:bg-primary-700 dark:text-primary-300",
      };
  }
}

export default function TaskItem({ task }: { task: Task }): React.JSX.Element {
  const {
    updateTask,
    setActionsOpen,
    setSelectedTask,
  } = useAppContext();

  const status = getStatus(getTaskStatus(task));
  const priority = priorities[task.priority];

  //const Icon = categoryIcons[task.category];


  return (
    <>
      <article
        onClick={() => { setSelectedTask(task); setActionsOpen(true); }}
        className={`
        group flex items-center justify-between gap-6
        rounded-2xl border p-5
        transition-all duration-200
        ${
          task.completed
            ? "border-accent-200 bg-accent-50/70 dark:border-accent-700 dark:bg-accent-900/20"
            : `
              border-primary-100 bg-white
              dark:border-primary-700 dark:bg-primary-800
              hover:border-accent-200 dark:hover:border-accent-500
            `
        }
      `}
      >
        <div className="flex items-center min-w-0 gap-5">
          <label className="relative flex cursor-pointer">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={(e) =>
                updateTask(task.id, {
                  completed: e.target.checked,
                })
              }
              onClick={(e) => e.stopPropagation()}
              className="
              transition border-2 rounded-md appearance-none cursor-pointer
              peer size-5
              border-primary-300
              checked:border-accent-600
              checked:bg-accent-600
            "
            />

            <span
              className="
              pointer-events-none absolute
              left-1/2 top-1/2
              hidden size-2.5
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-white
              peer-checked:block
            "
            />
          </label>

          <div className="min-w-0">
            <h3
              className={`
              truncate font-semibold transition-all
              ${
                task.completed
                  ? "text-primary-400 line-through dark:text-primary-500"
                  : "text-primary-800 dark:text-white"
              }
            `}
            >
              {task.title}
            </h3>

            <div className="flex items-center gap-2 mt-2">
              <span
                className=" flex items-center gap-3
                px-3 py-1 text-xs font-medium rounded-full
                bg-primary-100 text-primary-600
                dark:bg-primary-700 dark:text-primary-200
              "
              >
                {/*<Icon size={14}/>*/}
                {task.category}
              </span>

              <span
                className={`
                flex items-center gap-1
                rounded-full
                px-3 py-1
                text-xs font-medium
                ${status.style}
              `}
              >
                {/*status.icon*/}
                {status.label}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <div
            className="
            flex items-center gap-2 px-3 py-2 rounded-xl
            bg-primary-50 text-primary-500
            dark:bg-primary-700 dark:text-primary-300
          "
          >
            <Calendar size={15} />

            <span className="text-xs font-medium">
              {task.startDate?.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "2-digit",
              }) ?? "--"}

              {" → "}

              {task.deadline?.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "2-digit",
              }) ?? "--"}
            </span>
          </div>

          <div
            title={`Prioridade: ${priority.label}`}
            className="
            flex items-center gap-1 px-3 py-2 rounded-full
            bg-primary-50 dark:bg-primary-700
          "
          >
            <Circle size={10} fill="currentColor" className={`${priority.color}`} />

            <span
              className="
              hidden text-xs font-medium text-primary-600
              dark:text-primary-200
              lg:block
            "
            >
              {priority.label}
            </span>
          </div>
        </div>
      </article>
    </>
  );
}
