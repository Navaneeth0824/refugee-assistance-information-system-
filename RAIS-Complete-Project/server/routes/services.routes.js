import express from 'express';
import { db } from '../config/db.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// GET /api/services
router.get('/', (req, res) => {
  let services = db.getServices();
  const { category, ngoId, status } = req.query;

  if (category) services = services.filter(s => s.category === category);
  if (ngoId) services = services.filter(s => s.ngoId === ngoId);
  if (status) services = services.filter(s => s.status === status);

  res.json({ success: true, services });
});

// GET /api/services/:id
router.get('/:id', (req, res) => {
  const service = db.getServiceById(req.params.id);
  if (!service) {
    return res.status(404).json({ success: false, error: 'Aid service not found.' });
  }
  res.json({ success: true, service });
});

// POST /api/services - Create service
router.post('/', (req, res) => {
  const service = db.createService(req.body);
  res.status(201).json({ success: true, service });
});

// PUT /api/services/:id - Update service
router.put('/:id', (req, res) => {
  const updated = db.updateService(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, error: 'Aid service not found.' });
  }
  res.json({ success: true, service: updated });
});

// DELETE /api/services/:id - Delete service
router.delete('/:id', (req, res) => {
  const removed = db.deleteService(req.params.id);
  if (!removed) {
    return res.status(404).json({ success: false, error: 'Aid service not found.' });
  }
  res.json({ success: true, message: 'Service removed successfully.' });
});

export default router;
