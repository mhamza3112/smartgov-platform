import express from 'express';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json([
    { id: 1, name: 'Birth Certificate', department: 'Civil Registry', status: 'Active' },
    { id: 2, name: 'Business License', department: 'Commerce', status: 'Active' },
  ]);
});

export default router;
