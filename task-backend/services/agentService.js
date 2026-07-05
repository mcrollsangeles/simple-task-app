const db = require('../database');

// Get all agents
async function getAll() {
  const [rows] = await db.query('SELECT id, name, title, email FROM agents');
  return rows;
}

// Get agent by ID
async function getById(id) {
  const [rows] = await db.query('SELECT id, name, title, email FROM agents WHERE id = ?', [id]);
  return rows[0] || null;
}

// Create a new agent
async function create({ name, title, email }) {
  const [result] = await db.query(
    'INSERT INTO agents (name, title, email) VALUES (?, ?, ?)',
    [name, title || null, email || null]
  );
  return getById(result.insertId);
}

// Update an agent
async function update(id, { name, title, email }) {
  await db.query(
    'UPDATE agents SET name = ?, title = ?, email = ? WHERE id = ?',
    [name, title || null, email || null, id]
  );
  return getById(id);
}

// Delete an agent
async function remove(id) {
  const agent = await getById(id);
  if (!agent) return null;
  await db.query('DELETE FROM agents WHERE id = ?', [id]);
  return agent;
}

module.exports = { getAll, getById, create, update, remove };
