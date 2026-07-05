const router = require('express').Router();
const commentService = require('../services/commentService');

// GET /api/comments?taskId= - get all comments for a task
router.get('/', async (req, res) => {
  if (!req.query.taskId) {
    return res.status(400).json({ error: 'taskId query parameter is required' });
  }
  const comments = await commentService.getByTaskId(req.query.taskId);
  res.json(comments);
});

// POST /api/comments - add a comment to a task
router.post('/', async (req, res) => {
  const { taskId, authorName, comment } = req.body;
  if (!taskId || !authorName || !comment) {
    return res.status(400).json({ error: 'taskId, authorName, and comment are required' });
  }
  const newComment = await commentService.create({ taskId, authorName, comment });
  res.status(201).json(newComment);
});

module.exports = router;
