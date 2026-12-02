import express from 'express';
import { db } from '../config/db.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// GET /api/refugees - List all refugee profiles
router.get('/', (req, res) => {
  const refugees = db.getRefugees();
  res.json({ success: true, refugees });
});

// GET /api/refugees/:id
router.get('/:id', (req, res) => {
  const refugee = db.getRefugeeById(req.params.id);
  if (!refugee) {
    return res.status(404).json({ success: false, error: 'Refugee profile not found.' });
  }
  res.json({ success: true, refugee });
});

// PUT /api/refugees/:id - Update profile
router.put('/:id', (req, res) => {
  const updated = db.saveRefugee({ uid: req.params.id, ...req.body });
  res.json({ success: true, refugee: updated });
});

// PUT /api/refugees/:id/verify - Admin verification
router.put('/:id/verify', authenticateToken, requireRole('admin'), (req, res) => {
  const { status, notes, adminName } = req.body;
  const updated = db.verifyRefugee(req.params.id, status, notes, adminName || req.user.displayName);
  if (!updated) {
    return res.status(404).json({ success: false, error: 'Refugee profile not found.' });
  }

  // Create notification for refugee
  db.createNotification({
    userId: req.params.id,
    title: `Identity Verification ${status.toUpperCase()}`,
    message: notes || `Your profile verification has been updated to: ${status}`,
    type: status === 'verified' ? 'success' : 'warning'
  });

  res.json({ success: true, refugee: updated });
});

export default router;
