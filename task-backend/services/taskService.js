const db = require('../database');

// Get all tasks with optional filters and agent name
async function getAll(filters = {}) {
  let sql = `
    SELECT t.id, t.title, t.description, t.priority, t.category,
           t.requesterName, t.status, t.assignedTo, t.createdAt, t.updatedAt,
           a.name AS assignedToName, a.title AS assignedToTitle
    FROM tasks t
    LEFT JOIN agents a ON a.id = t.assignedTo
    WHERE 1=1
  `;
  const params = [];

  if (filters.status) {
    sql += ' AND t.status = ?';
    params.push(filters.status);
  }
  if (filters.priority) {
    sql += ' AND t.priority = ?';
    params.push(filters.priority);
  }

  sql += ' ORDER BY t.createdAt DESC';
  const [rows] = await db.query(sql, params);
  return rows;
}

// Get task by ID with agent name
async function getById(id) {
  const [rows] = await db.query(
    `SELECT t.id, t.title, t.description, t.priority, t.category,
            t.requesterName, t.status, t.assignedTo, t.createdAt, t.updatedAt,
            a.name AS assignedToName, a.title AS assignedToTitle
     FROM tasks t
     LEFT JOIN agents a ON a.id = t.assignedTo
     WHERE t.id = ?`,
    [id]
  );
  return rows[0] || null;
}

// Create a new task
async function create({ title, description, priority, category, requesterName, assignedTo }) {
  const [result] = await db.query(
    `INSERT INTO tasks (title, description, priority, category, requesterName, assignedTo)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [title, description, priority, category, requesterName, assignedTo || null]
  );
  return getById(result.insertId);
}

// Update a task (only status and assignedTo are commonly changed after creation)
async function update(id, { title, description, priority, category, requesterName, status, assignedTo }) {
  await db.query(
    `UPDATE tasks
        SET title = ?, description = ?, priority = ?, category = ?,
            requesterName = ?, status = ?, assignedTo = ?
      WHERE id = ?`,
    [title, description, priority, category, requesterName, status, assignedTo || null, id]
  );
  return getById(id);
}

// Update just the status (common operation)
async function updateStatus(id, status) {
  await db.query('UPDATE tasks SET status = ? WHERE id = ?', [status, id]);
  return getById(id);
}

// Assign a task to an agent
async function assign(id, agentId) {
  await db.query('UPDATE tasks SET assignedTo = ? WHERE id = ?', [agentId, id]);
  return getById(id);
}

// Delete a task
async function remove(id) {
  const task = await getById(id);
  if (!task) return null;
  await db.query('DELETE FROM tasks WHERE id = ?', [id]);
  return task;
}

module.exports = { getAll, getById, create, update, updateStatus, assign, remove };
