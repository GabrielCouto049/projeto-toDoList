import { Hand, Plus, Search } from "lucide-react";
import useAppContext from "../context/useAppContext";
import { createEmptyTask } from "../utils/createEmptyTask";

export default function Header(): React.JSX.Element {
  const { setTaskForm, searchQuery, setSearchQuery } = useAppContext();

  return (
    <header className="place-content-center col-start-2 row-start-1 row-end-2 pt-10 pr-10 -col-end-1 px-1">
      {/* Topo */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-5 mb-2 text-4xl text-primary-900 dark:text-white title">
            Olá, Usuário
            <Hand size={32} className="text-accent-500" />
          </h1>

          <p className="text-primary-500 dark:text-primary-300">
            Vamos focar e concluir suas tarefas.
          </p>
        </div>

        <div className="flex gap-5">
          <div
            className="
              flex items-center gap-3 px-5 py-3 w-96
              transition-all duration-200
              bg-white dark:bg-primary-800
              border border-primary-100 dark:border-primary-700
              shadow-sm rounded-2xl
              focus-within:border-accent-300 dark:focus-within:border-accent-500
            "
          >
            <Search
              size={20}
              className="text-primary-400 dark:text-primary-300"
            />

            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              type="text"
              placeholder="Buscar tarefas..."
              className="
                flex-1 bg-transparent outline-none
                text-primary-700 dark:text-primary-100
                placeholder:text-primary-400 dark:placeholder:text-primary-400
              "
            />
          </div>

          <button
            onClick={() =>
              setTaskForm({
                mode: "adding",
                task: createEmptyTask(),
                editingTaskId: null,
              })
            }
            className="
              h-full p-3 aspect-square rounded-xl
              bg-accent-500 hover:bg-accent-600
              text-accent-50
              shadow-lg shadow-accent-500/20
              transition-colors
            "
          >
            <Plus strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
