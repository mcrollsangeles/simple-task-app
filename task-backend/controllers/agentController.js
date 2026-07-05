const router = require('express').Router();
const agentService = require('../services/agentService');

// GET /api/agents - list all agents
router.get('/', async (req, res) => {
  const agents = await agentService.getAll();
  res.json(agents);
});

module.exports = router;
