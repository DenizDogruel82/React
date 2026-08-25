import { createContext, useState } from "react";

const TaskContext = createContext();

const TaskProvider = ({ children }) => {
  const [taskList, setTaskList] = useState(["Görev1", "Görev2"]);

  const addtask = (task) => {
    setTaskList((currentTasks) => [...currentTasks, task]);
  };

  const updateTask = (taskId, updatedTask) => {
    setTaskList((currentTasks) =>
      currentTasks.map((task, index) =>
        index === Number(taskId) ? updatedTask : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTaskList((currentTasks) =>
      currentTasks.filter((_, index) => index !== Number(taskId))
    );
  };

  return (
    <TaskContext.Provider value={{ taskList, addtask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export { TaskContext, TaskProvider };
