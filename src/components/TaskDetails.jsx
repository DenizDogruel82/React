import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { TaskContext } from "../TaskContext";

function TaskDetails(){
const {taskId}=useParams();
const navigate = useNavigate();
const { taskList, updateTask, deleteTask } = useContext(TaskContext);

const task = taskList[Number(taskId)];
const [updatedTask, setUpdatedTask] = useState(task ?? "");

const handleUpdateTask = () => {
  const trimmedTask = updatedTask.trim();

  if (trimmedTask !== "") {
    updateTask(taskId, trimmedTask);
    setUpdatedTask(trimmedTask);
  }
}
const handleDeleteTask = () => {
  deleteTask(taskId);
  navigate("/");
}

return(
    <div>
        <h1>Görev: {task ?? "Görev bulunamadı"}</h1>
    
    <input
      type="text"
      value={updatedTask}
      onChange={(e) => setUpdatedTask(e.target.value)}
    />
    <button onClick={handleUpdateTask}>Güncelle</button>
    <button onClick={handleDeleteTask}>Sil</button>
    </div>
)


}
export default TaskDetails
