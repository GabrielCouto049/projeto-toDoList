import { MoveDown, MoveUp } from "lucide-react";
import useAppContext from "../../context/useAppContext";
import TaskItem from "./TaskItem";
import FiltersDialog from "./FiltersDialog";
import TaskActionsDialog from "./TaskActionsDialog";
import DeleteConfirmDialog from "./DeleteConfirmDialog";

export default function TaskList(): React.JSX.Element {
  const { allTasks, sortedBy, setSortedBy, organizedTasks } = useAppContext();

  return (
    <section className="col-start-2 row-start-2 pb-10 pr-10 -col-end-1 -row-end-1">
      <div className="h-full p-10 bg-white dark:bg-primary-800 border shadow-sm rounded-2xl border-primary-100 dark:border-primary-700">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <h2 className="text-3xl text-primary-900 dark:text-white title">
            Todas as tarefas
          </h2>

          <div className="flex items-center gap-2">
            <div className="flex items-center overflow-hidden border shadow-sm rounded-xl border-primary-100 dark:border-primary-700">
              <button
                onClick={() =>
                  setSortedBy((prev) => ({ ...prev, criteria: "alpha" }))
                }
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 first:border-l-0 border-l border-primary-100 dark:border-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 ${
                  sortedBy.criteria === "alpha"
                    ? "bg-accent-500 text-white"
                    : "bg-primary-100 dark:bg-primary-700 text-primary-700 dark:text-primary-200 hover:bg-primary-200 dark:hover:bg-primary-600 hover:cursor-pointer"
                }`}
              >
                Alfabética
              </button>

              <button
                onClick={() =>
                  setSortedBy((prev) => ({ ...prev, criteria: "date" }))
                }
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 border-l border-primary-100 dark:border-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 ${
                  sortedBy.criteria === "date"
                    ? "bg-accent-500 text-white"
                    : "bg-primary-100 dark:bg-primary-700 text-primary-700 dark:text-primary-200 hover:bg-primary-200 dark:hover:bg-primary-600 hover:cursor-pointer"
                }`}
              >
                Data
              </button>
            </div>

            <button
              onClick={() =>
                setSortedBy((prev) => ({
                  ...prev,
                  direction: prev.direction === "down" ? "up" : "down",
                }))
              }
              className="
                flex items-center justify-center p-2.25
                transition-all
                border shadow-sm rounded-xl
                border-primary-100 dark:border-primary-700
                bg-primary-50 dark:bg-primary-700
                text-primary-700 dark:text-primary-200
                hover:bg-primary-100 dark:hover:bg-primary-600
                active:scale-95
              "
            >
              {sortedBy.direction === "down" ? (
                <MoveDown size={16} />
              ) : (
                <MoveUp size={16} />
              )}
            </button>
            
            <FiltersDialog />
            <TaskActionsDialog />
            <DeleteConfirmDialog />
          </div>
        </header>

        {allTasks.length === 0 && (
          <div className="grid items-center h-full grid-cols-2 gap-10">
            <div className="flex justify-center">
              <img
                src="/src/assets/illustration.svg"
                alt="Ilustração de lista de tarefas vazia"
                className="max-w-sm"
              />
            </div>

            <div className="flex flex-col justify-center gap-4">
              <h2 className="text-2xl text-primary-800 dark:text-white title">
                Oops, parece que não há nenhuma tarefa ainda.
              </h2>

              <p className="text-primary-600 dark:text-primary-300">
                Crie sua primeira tarefa para começar a organizar seu dia.
              </p>
            </div>
          </div>
        )}

        {/* Lista */}
        <div className="flex flex-col h-[90%] gap-5 overflow-auto">
          {organizedTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </div>
      </div>
    </section>
  );
}
