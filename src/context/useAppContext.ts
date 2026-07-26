import { createContext, useContext } from "react";
import useTask from "../hooks/useTask";
import useUI from "../hooks/useUI";

type AppContextType =
    ReturnType<typeof useTask>  &
    ReturnType<typeof useUI>;

export const AppContext = createContext<AppContextType | null>(null);

export default function useAppContext() {
    const context = useContext(AppContext);
    
    if (!context) {
        throw new Error("useAppContext must be used within an AppContextProvider");
    }
    
    return context;
}