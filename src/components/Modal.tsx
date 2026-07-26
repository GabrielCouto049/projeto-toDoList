import { X } from "lucide-react";
import useAppContext from "../context/useAppContext";

type ModalProps = {
  children: React.ReactNode;
};

export default function Modal({
  children,
}: ModalProps): React.JSX.Element {
  const { taskForm, setTaskForm } = useAppContext();

  return (
    <div
      role="dialog"
      className={`
        fixed inset-0 z-50 flex items-center justify-center
        bg-primary-900/25 dark:bg-black/60
        p-4 transition-all duration-300 ease-out
        ${taskForm ? "visible opacity-100" : "invisible opacity-0"}
      `}
    >
      <div
        className={`
          w-full max-w-lg rounded-2xl
          border border-primary-200 dark:border-primary-800
          bg-white dark:bg-primary-900
          p-6 shadow-xl
          transition-all duration-300 ease-out
          ${taskForm ? "translate-y-0 scale-100" : "translate-y-4 scale-95"}
        `}
      >
        <header className="mb-5 flex items-center justify-between">
          <h2 className="title text-2xl text-primary-900 dark:text-primary-100">
            <h2>
              {taskForm ? taskForm.mode === "adding"
                ? "Adicionar tarefa"
                : "Editar tarefa": ""}
            </h2>
          </h2>

          <button
            onClick={() => setTaskForm(null)}
            className="
              rounded-xl
              bg-red-400 p-3 text-red-50
              transition-colors
              hover:bg-red-500
              dark:bg-red-500
              dark:hover:bg-red-600
            "
          >
            <X strokeWidth={2.5} />
          </button>
        </header>

        <div className="text-primary-800 dark:text-primary-200">{children}</div>
      </div>
    </div>
  );
}
