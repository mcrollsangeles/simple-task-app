const router = require('express').Router();
const taskService = require('../services/taskService');

// GET /api/tasks - list all tasks with optional ?status=&priority= filters
router.get('/', async (req, res) => {
  const tasks = await taskService.getAll(req.query);
  res.json(tasks);
});

// GET /api/tasks/:id - get single task
router.get('/:id', async (req, res) => {
  const task = await taskService.getById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// POST /api/tasks - create a new task
router.post('/', async (req, res) => {
  const { title, description, priority, category, requesterName, assignedTo } = req.body;
  if (!title || !description || !requesterName) {
    return res.status(400).json({ error: 'Title, description, and requesterName are required' });
  }
  const task = await taskService.create({ title, description, priority, category, requesterName, assignedTo });
  res.status(201).json(task);
});

// PATCH /api/tasks/:id/status - update status only
router.patch('/:id/status', async (req, res) => {
  const { status } = req.body;
  const validStatuses = ['Open', 'In Progress', 'Resolved'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `Status must be one of: ${validStatuses.join(', ')}` });
  }
  const task = await taskService.updateStatus(req.params.id, status);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// PATCH /api/tasks/:id/assign - assign an agent
router.patch('/:id/assign', async (req, res) => {
  const { agentId } = req.body;
  const task = await taskService.assign(req.params.id, agentId || null);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

module.exports = router;
