import {
  Check,
  CheckCircle,
  CircleQuestionMark,
  Clock,
  List,
  Moon,
  Settings,
  Zap,
} from "lucide-react";
import useAppContext from "../context/useAppContext";

export default function Menu(): React.JSX.Element {
  const {
    allTasks,
    setFilteredBy,
    filteredBy,
    taskStatusCounter,
    changeMode,
  } = useAppContext();

  const filters = [
    {
      label: "Todas",
      icon: List,
      count: allTasks.length,
      value: { by: "none", arg: null },
    },
    {
      label: "Em Progresso",
      icon: Zap,
      count: taskStatusCounter.inProgress,
      value: { by: "status", arg: "inProgress" },
    },
    {
      label: "Próximas",
      icon: Clock,
      count: taskStatusCounter.upcoming,
      value: { by: "status", arg: "upcoming" },
    },
    {
      label: "Concluídas",
      icon: CheckCircle,
      count: taskStatusCounter.completed,
      value: { by: "status", arg: "completed" },
    },
  ] as const;

  return (
    <aside className="flex flex-col justify-between col-start-1 col-end-2 row-start-1 -row-end-1 px-6 py-8 bg-primary-50 dark:bg-primary-900 border-r border-primary-100 dark:border-primary-800">
      <div>
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="rounded-2xl bg-linear-to-br from-accent-500 to-accent-700 p-3 shadow-lg shadow-accent-700/20">
            <Check size={22} strokeWidth={3} className="text-white" />
          </div>

          <h1 className="title text-3xl leading-none text-primary-900 dark:text-white">
            Focus
            <span className="text-accent-600 dark:text-accent-400">Task</span>
          </h1>
        </div>

        {/* Navegação */}
        <section>
          <p className="mb-4 px-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary-400 dark:text-primary-300">
            Navegação
          </p>

          <div className="space-y-2">
            {filters.map(({ label, icon: Icon, count, value }) => {
              const isActive =
                filteredBy.by === value.by && filteredBy.arg === value.arg;

              return (
                <button
                  key={label}
                  onClick={() => setFilteredBy(value)}
                  className={`filter-button ${isActive ? "active" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={20} />
                    <span>{label}</span>
                  </div>

                  <span className="filter-badge">{count}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <footer>
        <div className="mb-6 h-px w-full bg-primary-200 dark:bg-primary-700" />

        <div className="flex items-center justify-center gap-2">
          <button
            onClick={changeMode}
            className="icon-button"
          >
            <Moon size={20} />
          </button>

          <button className="icon-button">
            <Settings size={20} />
          </button>

          <button className="icon-button">
            <CircleQuestionMark size={20} />
          </button>
        </div>
      </footer>
    </aside>
  );
}