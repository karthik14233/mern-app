import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/tasks";

function Tasklist() {
    const [tasks,settasks] = usestate([]);
    const [input, setinput] = usestate("");

    useEffect(() => {
        fetchTasks();
    }, []);
    
    const fetchTasks = async () => {
        try {
            const res = await axios.get(API);
            settasks(res.data);
        } catch (error) {
            console.error("error is found", error);
        }
    };
    const addtask = async () => {
        if (input.trim() )return;
        try {
            const res = await axios.post(API, { title: input });
            settasks([...tasks, res.data]);
            setinput("");
        } catch (error) {
            console.error("error is found ", error);
        }
    };
    const toggglecomplete = async(Id,currentStatus) => {
        try {
            const res = await axios.put('${API}/${/Id}', {
                completed: !currentStatus,
            });
            settasks(
                tasks.map(task =>
                    task._id === Id ? res.data : task
            ));
        } catch (err) {
            console.error("errror iS found and fix it ", err);
        }
    };
    const deletetask = async (Id) => {
        try {
            await axios.delete('${API}/${Id}');
            settasks(tasks.filter(task => task._id !== Id));
      } catch (error ) {
        console.error ("error is found while delleting the task", error,message);
      }
    };

    return (
    <div style={{ padding: "20px" }}>
      <h2>Todo App</h2>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)} // ✅ Corrected from "onchange"
        placeholder="Add a new task"
      />
      <button onClick={addTask}>Add Task</button> {/* ✅ Corrected "onclick" */}

      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task._id}>
              <span
                onClick={() => toggleComplete(task._id, task.completed)}
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                  cursor: "pointer",
                }}
              >
                {task.todotask}
              </span>
              <button onClick={() => deleteTask(task._id)}>❌</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Tasklist;
                 
