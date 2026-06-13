const db = require("../config/db");

// Create Task
const createTask = (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.id;

  db.query(
    "INSERT INTO tasks (user_id, title, description) VALUES (?, ?, ?)",
    [userId, title, description],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(201).json({
        message: "Task Created Successfully",
      });
    }
  );
};

// Get All Tasks
const getTasks = (req, res) => {
  const userId = req.user.id;

  db.query(
    "SELECT * FROM tasks WHERE user_id=?",
    [userId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    }
  );
};

// Update Task
const updateTask = (req, res) => {
  const { title, description, status } = req.body;

  db.query(
    "UPDATE tasks SET title=?, description=?, status=? WHERE id=?",
    [title, description, status, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Task Updated Successfully",
      });
    }
  );
};

// Delete Task
const deleteTask = (req, res) => {
  db.query(
    "DELETE FROM tasks WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Task Deleted Successfully",
      });
    }
  );
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};