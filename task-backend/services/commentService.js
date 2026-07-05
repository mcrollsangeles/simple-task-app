const db = require('../database');

// Get all comments for a task
async function getByTaskId(taskId) {
  const [rows] = await db.query(
    'SELECT id, taskId, authorName, comment, createdAt FROM comments WHERE taskId = ? ORDER BY createdAt ASC',
    [taskId]
  );
  return rows;
}

// Get a single comment by ID
async function getById(id) {
  const [rows] = await db.query(
    'SELECT id, taskId, authorName, comment, createdAt FROM comments WHERE id = ?',
    [id]
  );
  return rows[0] || null;
}

// Add a comment to a task
async function create({ taskId, authorName, comment }) {
  const [result] = await db.query(
    'INSERT INTO comments (taskId, authorName, comment) VALUES (?, ?, ?)',
    [taskId, authorName, comment]
  );
  return getById(result.insertId);
}

// Update a comment
async function update(id, { comment }) {
  await db.query('UPDATE comments SET comment = ? WHERE id = ?', [comment, id]);
  return getById(id);
}

// Delete a comment
async function remove(id) {
  const comment = await getById(id);
  if (!comment) return null;
  await db.query('DELETE FROM comments WHERE id = ?', [id]);
  return comment;
}

module.exports = { getByTaskId, getById, create, update, remove };
