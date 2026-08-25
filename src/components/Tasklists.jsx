import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { TaskContext } from '../TaskContext';

function TaskList(){
 const {taskList, addtask} = useContext(TaskContext);
 const [newTask, setNewTask] = useState('');


 function handleAddTask(){
    const trimmedTask = newTask.trim();

    if (trimmedTask !== '') {
      addtask(newTask);
      setNewTask('');
    }


 }

    return(
        <div>
            <h1>TaskList</h1>
            <ul>
                {taskList.map((task, index) => (
                  <li key={index}>{task}-<Link to={`/TaskDetails/${index}`}>Detaya Git</Link></li>
                ))}

                
            </ul>
            <input type="text" value={newTask} onChange={(e) => setNewTask(e.target.value)} />
            <button onClick={handleAddTask}>Görev Ekle</button>
        </div>
    )
}
export default TaskList;
