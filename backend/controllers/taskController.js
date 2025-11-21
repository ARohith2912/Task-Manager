const { runAsync, getAsync, allAsync } = require('../models/dbAsync');
const { taskSchema } = require('../utils/validation');

// Create Task
exports.createTask = async (req, res) => {
  try {
    const { error } = taskSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { title, status } = req.body;
    await runAsync('INSERT INTO tasks (title, status, userId) VALUES (?, ?, ?)', [title, status || 'Pending', req.user.id]);
    res.json({ message: 'Task created' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get Tasks (with pagination & search)
exports.getTasks = async (req, res) => {
  try {
    let { page = 1, limit = 5, search = '', status } = req.query;
    page = parseInt(page); limit = parseInt(limit);

    let sql = 'SELECT * FROM tasks WHERE userId = ? AND title LIKE ?';
    const params = [req.user.id, `%${search}%`];

    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }

    sql += ' ORDER BY id DESC LIMIT ? OFFSET ?';
    params.push(limit, (page - 1) * limit);

    const tasks = await allAsync(sql, params);
    res.json({ page, limit, tasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update Task
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = taskSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const task = await getAsync('SELECT * FROM tasks WHERE id = ? AND userId = ?', [id, req.user.id]);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const { title, status } = req.body;
    await runAsync('UPDATE tasks SET title = ?, status = ? WHERE id = ?', [title, status, id]);
    res.json({ message: 'Task updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete Task
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await getAsync('SELECT * FROM tasks WHERE id = ? AND userId = ?', [id, req.user.id]);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    await runAsync('DELETE FROM tasks WHERE id = ?', [id]);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
