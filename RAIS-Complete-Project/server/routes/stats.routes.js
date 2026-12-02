import express from 'express';
import { db } from '../config/db.js';

const router = express.Router();

// GET /api/stats
router.get('/', (req, res) => {
  const stats = db.getStats();
  res.json({ success: true, stats });
});

export default router;
