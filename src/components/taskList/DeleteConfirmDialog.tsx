import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { AlertTriangle } from "lucide-react";
import useAppContext from "../../context/useAppContext";

export default function DeleteConfirmDialog() {
  const { deleteConfirmOpen, setDeleteConfirmOpen, selectedTask, deleteTask } = useAppContext()

  function handleConfirm() {
    if (!selectedTask) return;
    deleteTask(selectedTask.id);
    setDeleteConfirmOpen(false);
  }

  return (
    <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
      <DialogContent className="w-80 p-6 rounded-2xl border-primary-200 dark:border-primary-700 bg-white dark:bg-primary-900 flex flex-col items-center gap-4">
        <div className="flex items-center justify-center size-12 rounded-full bg-red-100 dark:bg-red-900/40">
          <AlertTriangle size={24} className="text-red-600 dark:text-red-400" />
        </div>

        <DialogHeader className="items-center">
          <DialogTitle className="text-lg font-semibold text-primary-800 dark:text-primary-100">
            Excluir tarefa
          </DialogTitle>
        </DialogHeader>

        <p className="text-sm text-primary-500 dark:text-primary-400 text-center">
          Tem certeza que deseja excluir esta tarefa? Essa ação não pode ser desfeita.
        </p>

        <div className="flex w-full gap-3 mt-2">
          <Button
            variant="outline"
            onClick={() => setDeleteConfirmOpen(false)}
            className="flex-1 rounded-xl border-primary-200 dark:border-primary-600 text-primary-700 dark:text-primary-200 hover:bg-primary-100 dark:hover:bg-primary-700"
          >
            Cancelar
          </Button>

          <Button
            variant="destructive"
            onClick={handleConfirm}
            className="flex-1 rounded-xl"
          >
            Confirmar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
