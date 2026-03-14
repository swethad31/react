// Import required dependencies
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

// Initialize Express app and set port
const app = express();
const PORT = 3000;

// Enable CORS to allow requests from frontend
app.use(cors());
// Parse incoming JSON requests
app.use(express.json());

/**
 * SQL Database Connection Configuration
 * Connects to 'task' database on localhost
 * Uses root user with no password (development setup)
 */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "task"
});

// Establish database connection and log status
db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL");
  }
});


/**
 * GET /tasks - Retrieves all tasks from the database
 * Ordered by ID in descending order (newest first)
 * Returns: Array of task objects
 */
app.get("/tasks", (req, res) => {

  const sql = "SELECT * FROM tasks ORDER BY id DESC";

  db.query(sql, (err, results) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results);

  });

});


/**
 * POST /tasks - Creates a new task
 * Expects: { title: string }
 * Validates that title is not empty and creates task with done=0
 * Returns: Object with id, title, and done status
 */
app.post("/tasks", (req, res) => {

  const { title } = req.body;

  // Validate task title is provided and not empty
  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }

  const sql = "INSERT INTO tasks (title, done) VALUES (?, ?)";

  // Insert task with done status set to 0 (incomplete)
  db.query(sql, [title.trim(), 0], (err, result) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Return the newly created task
    res.status(201).json({
      id: result.insertId,
      title: title.trim(),
      done: 0
    });

  });

});


/**
 * PUT /tasks/:id - Toggles the completion status of a task
 * Fetches the current task, toggles done status (0->1 or 1->0)
 * Returns: Success message
 */
app.put("/tasks/:id", (req, res) => {

  const { id } = req.params;

  // First, fetch the current task status
  const getTask = "SELECT * FROM tasks WHERE id = ?";

  db.query(getTask, [id], (err, result) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Check if task exists
    if (result.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    const task = result[0];
    // Toggle the done status: if done=1 set to 0, otherwise set to 1
    const newDone = task.done === 1 ? 0 : 1;

    const updateTask = "UPDATE tasks SET done = ? WHERE id = ?";

    // Update the task with the new done status
    db.query(updateTask, [newDone, id], (err) => {

      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({ message: "Task updated successfully" });

    });

  });

});


/**
 * DELETE /tasks/:id - Deletes a task from the database
 * Removes the task record and returns success message
 * Returns: Success message or error if task not found
 */
app.delete("/tasks/:id", (req, res) => {

  const { id } = req.params;

  const sql = "DELETE FROM tasks WHERE id = ?";

  db.query(sql, [id], (err, result) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Check if a task was actually deleted
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });

  });

});

// Start the Express server on the specified PORT
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});