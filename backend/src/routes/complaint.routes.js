import express from 'express';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json([
    { id: 1, title: 'Road maintenance', status: 'Open', priority: 'High' },
    { id: 2, title: 'Water outage', status: 'In Progress', priority: 'Medium' },
  ]);
});

export default router;
