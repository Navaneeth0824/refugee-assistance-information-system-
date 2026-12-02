import express from 'express';
import { db } from '../config/db.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// GET /api/ngos - List all NGOs
router.get('/', (req, res) => {
  const ngos = db.getNgos();
  res.json({ success: true, ngos });
});

// GET /api/ngos/:id
router.get('/:id', (req, res) => {
  const ngo = db.getNgoById(req.params.id);
  if (!ngo) {
    return res.status(404).json({ success: false, error: 'NGO profile not found.' });
  }
  res.json({ success: true, ngo });
});

// PUT /api/ngos/:id - Update profile
router.put('/:id', (req, res) => {
  const updated = db.saveNgo({ uid: req.params.id, ...req.body });
  res.json({ success: true, ngo: updated });
});

// PUT /api/ngos/:id/verify - Admin verify NGO
router.put('/:id/verify', authenticateToken, requireRole('admin'), (req, res) => {
  const { isVerified } = req.body;
  const updated = db.verifyNgo(req.params.id, isVerified);
  if (!updated) {
    return res.status(404).json({ success: false, error: 'NGO profile not found.' });
  }
  res.json({ success: true, ngo: updated });
});

export default router;
