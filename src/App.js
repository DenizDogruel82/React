import React from "react";
import Tasklist from  "./components/Tasklists"
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import TaskDetails from "./components/TaskDetails"
import { TaskProvider } from "./TaskContext";

function App() {
  return (
<TaskProvider>
     <Router>
      <Routes>
       <Route path="/" element={<Tasklist/>}>

        </Route>
         <Route path="/TaskDetails/:taskId" element={<TaskDetails/>}> 

        </Route>
      </Routes>
     </Router>
</TaskProvider>
  );
}

export default App;
