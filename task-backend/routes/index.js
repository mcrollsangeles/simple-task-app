const router = require('express').Router();
const agentRoutes = require('../controllers/agentController');
const taskRoutes = require('../controllers/taskController');
const commentRoutes = require('../controllers/commentController');

router.use('/api/agents', agentRoutes);
router.use('/api/tasks', taskRoutes);
router.use('/api/comments', commentRoutes);

module.exports = router;
