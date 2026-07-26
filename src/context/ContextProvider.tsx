import { useMemo, type ReactNode } from "react";
import { AppContext  } from "./useAppContext";
import useUI from "../hooks/useUI";
import useTask from "../hooks/useTask";

interface ContextProviderProps {
  children: ReactNode;
}

function TaskProvider({ children }: ContextProviderProps) {
  const task = useTask();
  const ui = useUI();

  const DATA = useMemo(() => ({ ...task, ...ui }), [task, ui]);

  return <AppContext.Provider value={DATA}>{children}</AppContext.Provider>;
}

export default function ContextProvider({ children }: ContextProviderProps) {
  return (
    <TaskProvider>
      {children}
    </TaskProvider>
  );
}
