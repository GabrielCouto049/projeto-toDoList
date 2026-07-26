import Header from "../components/Header";
import Navbar from "../components/Menu";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/taskList/TaskList";

import ContextProvider from "../context/ContextProvider";

export default function App(): React.JSX.Element {
  return (
    <ContextProvider>
      <div className="grid w-screen h-screen grid-cols-6 grid-rows-6 gap-10 dark:bg-primary-800">
        <TaskForm />
        <Navbar />
        <Header />
        <TaskList />
      </div>
    </ContextProvider>
  );
}
