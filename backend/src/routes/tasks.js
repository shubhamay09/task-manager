const { Router } = require("express");
const store = require("../store");

const router = Router();

// GET /tasks — optionally filter by ?status=completed|incomplete
router.get("/", (req, res) => {
  let tasks = store.getAll();
  const { status } = req.query;
  if (status === "completed") tasks = tasks.filter((t) => t.completed);
  else if (status === "incomplete") tasks = tasks.filter((t) => !t.completed);
  res.json({ data: tasks });
});

// POST /tasks
router.post("/", (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "title is required and must be a non-empty string" });
  }
  if (title.trim().length > 200) {
    return res.status(400).json({ error: "title must be 200 characters or fewer" });
  }
  const task = store.create(title);
  res.status(201).json({ data: task });
});

// PATCH /tasks/:id
router.patch("/:id", (req, res) => {
  const { completed, title } = req.body;
  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({ error: "completed must be a boolean" });
  }
  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    return res.status(400).json({ error: "title must be a non-empty string" });
  }
  const task = store.update(req.params.id, { completed, title });
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json({ data: task });
});

// DELETE /tasks/:id
router.delete("/:id", (req, res) => {
  const deleted = store.remove(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Task not found" });
  res.status(204).send();
});

module.exports = router;
