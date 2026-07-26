import useAppContext from "../../context/useAppContext";
import { priorities } from "../../libs/priorities";
import { categoryIcons } from "../../libs/categoryIcons";
import { CATEGORIES, type Category, type Priority } from "../../types/taskTypes";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Circle, SlidersHorizontal, X } from "lucide-react";

export default function FiltersDialog() {
  const { filteredBy, setFilteredBy } = useAppContext();

  const isCategoryActive = (cat: Category) =>
    filteredBy.by === "category" && filteredBy.arg === cat;

  const isPriorityActive = (p: Priority) =>
    filteredBy.by === "priority" && filteredBy.arg === p;

  function toggleCategory(cat: Category) {
    if (isCategoryActive(cat)) {
      setFilteredBy({ by: "none", arg: null });
    } else {
      setFilteredBy({ by: "category", arg: cat });
    }
  }

  function togglePriority(p: Priority) {
    if (isPriorityActive(p)) {
      setFilteredBy({ by: "none", arg: null });
    } else {
      setFilteredBy({ by: "priority", arg: p });
    }
  }

  function clearFilters() {
    setFilteredBy({ by: "none", arg: null });
  }

  const hasActiveFilter = filteredBy.by !== "none";

  return (
    <Dialog>
      <DialogTrigger className="relative icon-button">
        <SlidersHorizontal size={20} />
        {hasActiveFilter && (
          <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-accent-500" />
        )}
      </DialogTrigger>

      <DialogContent className="w-120 max-h-[80vh] p-0 gap-0 overflow-hidden dark:bg-primary-900">
        <DialogHeader className="px-6 pt-6 pb-4">
          <DialogTitle className="title text-xl text-primary-800 dark:text-primary-100">
            Filtros
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-6 px-6 pb-6 overflow-y-auto max-h-[calc(80vh-80px)]">
          {/* Categoria */}
          <section>
            <h3 className="text-sm font-semibold text-primary-500 dark:text-primary-400 mb-3">
              Categoria
            </h3>
            <div className="grid grid-cols-5 gap-2">
              {Object.values(CATEGORIES).map((category) => {
                const Icon = categoryIcons[category];
                const active = isCategoryActive(category);

                return (
                  <button
                    key={category}
                    onClick={() => toggleCategory(category)}
                    className={`
                      flex flex-col items-center justify-center gap-1.5
                      p-3 rounded-xl text-xs font-medium
                      transition-all duration-150
                      ${
                        active
                          ? "bg-accent-500 text-white shadow-md shadow-accent-500/20"
                          : "bg-primary-50 dark:bg-primary-900 text-primary-600 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-800"
                      }
                    `}
                  >
                    <Icon size={20} strokeWidth={active ? 2.5 : 2} />
                    <span className="truncate w-full text-center leading-tight">
                      {category}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Prioridade */}
          <section>
            <h3 className="text-sm font-semibold text-primary-500 dark:text-primary-400 mb-3">
              Prioridade
            </h3>
            <div className="flex flex-col gap-1.5">
              {Object.entries(priorities).map(([priority, data]) => {
                const p = Number(priority) as Priority;
                const active = isPriorityActive(p);

                return (
                  <button
                    key={priority}
                    onClick={() => togglePriority(p)}
                    className={`
                      flex items-center gap-3 w-full px-4 py-2.5
                      rounded-xl text-sm font-medium
                      transition-all duration-150
                      ${
                        active
                          ? "bg-accent-100 dark:bg-accent-900/40 text-accent-800 dark:text-accent-200"
                          : "text-primary-600 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900"
                      }
                    `}
                  >
                    <Circle
                      size={12}
                      fill="currentColor"
                      className={data.color}
                    />
                    {data.label}
                    {active && (
                      <X size={14} className="ml-auto text-accent-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Limpar filtros */}
          {hasActiveFilter && (
            <Button
              variant="outline"
              onClick={clearFilters}
              className="w-full rounded-xl border-primary-200 dark:border-primary-600 text-primary-700 dark:text-primary-200 hover:bg-primary-100 dark:hover:bg-primary-700"
            >
              Limpar filtros
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
