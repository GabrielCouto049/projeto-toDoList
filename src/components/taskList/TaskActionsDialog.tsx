import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Pencil, Trash2 } from "lucide-react";
import useAppContext from "../../context/useAppContext";
import taskToDraftTask from "../../utils/taskToDraftTask";

export default function TaskActionsDialog() {
  const { actionsOpen, setActionsOpen, selectedTask, setTaskForm, setDeleteConfirmOpen } = useAppContext();

  function handleEdit() {
    if (!selectedTask) return;
    setActionsOpen(false);
    setTaskForm({
      task: taskToDraftTask(selectedTask),
      mode: "editing",
      editingTaskId: selectedTask.id,
    });
  }

  function handleDelete() {
    setActionsOpen(false);
    setDeleteConfirmOpen(true);
  }

  return (
    <Dialog open={actionsOpen} onOpenChange={setActionsOpen}>
      <DialogContent className="w-64 p-4 rounded-2xl border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900 flex flex-col gap-2">
        <DialogHeader className="mb-1">
          <DialogTitle className="text-sm font-semibold text-primary-700 dark:text-primary-200 px-2">
            Ações da tarefa
          </DialogTitle>
        </DialogHeader>

        <button
          onClick={handleEdit}
          className="
            flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium
            text-primary-700 dark:text-primary-200
            hover:bg-primary-100 dark:hover:bg-primary-700
            transition-colors
          "
        >
          <Pencil size={16} />
          Editar
        </button>

        <button
          onClick={handleDelete}
          className="
            flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium
            text-red-600 dark:text-red-400
            hover:bg-red-50 dark:hover:bg-red-900/30
            transition-colors
          "
        >
          <Trash2 size={16} />
          Excluir
        </button>
      </DialogContent>
    </Dialog>
  );
}
