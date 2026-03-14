// Importing React hooks for state management and side effects
import { useEffect, useState } from "react";
import "./index.css";

// API endpoint for task management
const API_URL = "http://localhost:3000/tasks";

/**
 * App Component - Main task manager application
 * Handles CRUD operations for tasks (Create, Read, Update, Delete)
 * Communicates with backend API to persist task data
 */
function App() {

  // State to store the list of tasks from the database
  const [tasks, setTasks] = useState([]);
  // State to manage the input value for new task title
  const [title, setTitle] = useState("");

  // useEffect hook to fetch tasks from the API when component mounts
  // Empty dependency array ensures this runs only once on mount
  useEffect(() => {

    const loadTasks = async () => {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
    };

    // Call the async function to load tasks from the database
    loadTasks();

  }, []);


  /**
   * handleSubmit - Handles form submission to create a new task
   * Validates input, sends POST request to API, and refreshes task list
   */
  const handleSubmit = async (e) => {
    
    e.preventDefault();

    // Validate that the title is not empty
    if (!title.trim()) {
      alert("Enter a task");
      return;
    }

    // Send POST request to create a new task
    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title })
    });

    // Clear the input field and refresh the task list
    setTitle("");
    fetchTasks();

  };


  /**
   * fetchTasks - Fetches all tasks from the API and updates state
   * Used after creating, updating, or deleting tasks
   */
  const fetchTasks = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setTasks(data);
  };


  /**
   * toggleTask - Toggles the completion status of a task
   * Sends PUT request to update task's done status
   * @param {number} id - The ID of the task to toggle
   */
  const toggleTask = async (id) => {

    await fetch(`${API_URL}/${id}`, {
      method: "PUT"
    });

    // Refresh the task list after toggling
    fetchTasks();

  };


  /**
   * deleteTask - Deletes a task from the database
   * Sends DELETE request to remove the task
   * @param {number} id - The ID of the task to delete
   */
  const deleteTask = async (id) => {

    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    // Refresh the task list after deletion
    fetchTasks();

  };


  // Render the task manager UI
  return (

    <div className="container">

      <h1>Mini Task Manager</h1>

      {/* Form to add new tasks */}
      <form onSubmit={handleSubmit} className="task-form">

        <input
          type="text"
          placeholder="Enter task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button type="submit">Add Task</button>

      </form>

      {/* List of all tasks */}
      <ul className="task-list">

        {/* Map through tasks array and render each task */}
        {tasks.map((task) => (

          <li key={task.id} className={task.done === 1 ? "done" : ""}>

            <span>{task.title}</span>

            {/* Action buttons for each task */}
            <div className="actions">

              {/* Toggle task completion status */}
              <button onClick={() => toggleTask(task.id)}>
                {task.done ? "Undo" : "Done"}
              </button>

              {/* Delete task button */}
              <button onClick={() => deleteTask(task.id)}>
                Delete
              </button>

            </div>

          </li>

        ))}

      </ul>

    </div>

  );

}

export default App;