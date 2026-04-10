const { randomUUID } = require("crypto");

const tasks = [];

const findById = (id) => tasks.find((t) => t.id === id);

const getAll = () => [...tasks];

const create = (title) => {
  const task = {
    id: randomUUID(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  return task;
};

const update = (id, fields) => {
  const task = findById(id);
  if (!task) return null;
  if (typeof fields.completed === "boolean") task.completed = fields.completed;
  if (typeof fields.title === "string" && fields.title.trim()) {
    task.title = fields.title.trim();
  }
  return task;
};

const remove = (id) => {
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return false;
  tasks.splice(idx, 1);
  return true;
};

module.exports = { getAll, create, update, remove, findById };
