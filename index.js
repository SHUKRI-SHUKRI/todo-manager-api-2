
import express from "express";

const app = express();

app.use(express.json());

// Temporary database
let tasks = [
  { id: 1, title: "Study Node.js", done: false },
  { id: 2, title: "Learn Express", done: true }
];

// 1. GET all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// 2. GET task by ID
app.get("/tasks/:id", (req, res) => {
  const task = tasks.find(
    t => t.id === Number(req.params.id)
  );

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(task);
});

// 3. POST create task
app.post("/tasks", (req, res) => {
  const { title, done } = req.body;

  if (!title || typeof done !== "boolean") {
    return res.status(400).json({
      error: "Title and done are required"
    });
  }

  const newTask = {
    id: Date.now(),
    title,
    done
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// 4. PUT replace entire task
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, done } = req.body;

  if (!title || typeof done !== "boolean") {
    return res.status(400).json({
      error: "Title and done are required"
    });
  }

  tasks[index] = { id, title, done };

  res.json(tasks[index]);
});

// 5. PATCH update part of task
app.patch("/tasks/:id", (req, res) => {
  const task = tasks.find(
    t => t.id === Number(req.params.id)
  );

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, done } = req.body;

  if (
    Object.keys(req.body).length === 0 ||
    (title === undefined && done === undefined) ||
    (title !== undefined && (typeof title !== "string" || !title.trim())) ||
    (done !== undefined && typeof done !== "boolean")
  ) {
    return res.status(400).json({ error: "Invalid task data" });
  }

  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;

  res.json(task);
});

// 6. DELETE task
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(index, 1);

  res.json({ message: "Task deleted successfully" });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
