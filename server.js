const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// In-memory storage
let tasks = [];
let currentId = 1;

/*
  Function to validate request body
  - For create: title is required
  - For update: at least one field should be provided
*/
function validateTask(data, isUpdate = false) {
  const { title, description } = data;

  if (!isUpdate) {
    if (!title || title.trim() === "") {
      return "Title is required.";
    }
  } else {
    if (!title && !description) {
      return "Provide at least title or description to update.";
    }
  }

  return null;
}

// find task
function getTask(id) {
  return tasks.find(t => t.id === id);
}

// Root route
app.get("/", (req, res) => {
  res.json({ message: "Task Manager API is running." });
});

// TASK ROUTES

// Create task
app.post("/tasks", (req, res) => {
  const error = validateTask(req.body);

  if (error) {
    return res.status(400).json({ message: error });
  }

  const newTask = {
    id: currentId++,
    title: req.body.title.trim(),
    description: req.body.description || "",
    status: "pending",
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);

  res.status(201).json({
    message: "Task created successfully.",
    task: newTask
  });
});

// Get all tasks (with filter & sort)
app.get("/tasks", (req, res) => {
  let result = [...tasks];

  // Filter by status
  if (req.query.status) {
    result = result.filter(t => t.status === req.query.status);
  }

  // Sort by created time
  if (req.query.sort === "createdAt") {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }

  res.json({
    count: result.length,
    tasks: result
  });
});

// Get single task
app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = getTask(id);

  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  res.json(task);
});

// Update task
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = getTask(id);

  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  const error = validateTask(req.body, true);
  if (error) {
    return res.status(400).json({ message: error });
  }

  if (req.body.title) task.title = req.body.title.trim();
  if (req.body.description) task.description = req.body.description.trim();

  res.json({
    message: "Task updated successfully.",
    task
  });
});

// Mark task as done
app.patch("/tasks/:id/done", (req, res) => {
  const id = Number(req.params.id);
  const task = getTask(id);

  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  task.status = "done";

  res.json({
    message: "Task marked as done.",
    task
  });
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found." });
  }

  const deleted = tasks.splice(index, 1);

  res.json({
    message: "Task deleted successfully.",
    task: deleted[0]
  });
});

/*
  Handle unsupported methods
*/
app.all("/tasks", (req, res) => {
  if (!["GET", "POST"].includes(req.method)) {
    return res.status(405).json({ message: "Method not allowed." });
  }
});

app.all("/tasks/:id", (req, res) => {
  if (!["GET", "PUT", "DELETE"].includes(req.method)) {
    return res.status(405).json({ message: "Method not allowed." });
  }
});

app.all("/tasks/:id/done", (req, res) => {
  if (req.method !== "PATCH") {
    return res.status(405).json({ message: "Method not allowed." });
  }
});

// Unknown route
app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});