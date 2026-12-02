import express from 'express';
import { db } from '../config/db.js';

const router = express.Router();

// GET /api/requests
router.get('/', (req, res) => {
  let requests = db.getRequests();
  const { refugeeId, ngoId, status, category } = req.query;

  if (refugeeId) requests = requests.filter(r => r.refugeeId === refugeeId);
  if (ngoId) requests = requests.filter(r => r.assignedNgoId === ngoId);
  if (status) requests = requests.filter(r => r.status === status);
  if (category) requests = requests.filter(r => r.category === category);

  res.json({ success: true, requests });
});

// GET /api/requests/:id
router.get('/:id', (req, res) => {
  const request = db.getRequestById(req.params.id);
  if (!request) {
    return res.status(404).json({ success: false, error: 'Assistance request ticket not found.' });
  }
  res.json({ success: true, request });
});

// POST /api/requests - Create new request
router.post('/', (req, res) => {
  const newReq = db.createRequest(req.body);
  res.status(201).json({ success: true, request: newReq });
});

// PUT /api/requests/:id/status - Update ticket status
router.put('/:id/status', (req, res) => {
  const { status, ngoId, ngoName, notes } = req.body;
  const updated = db.updateRequestStatus(req.params.id, status, { ngoId, ngoName, notes });
  if (!updated) {
    return res.status(404).json({ success: false, error: 'Assistance request ticket not found.' });
  }

  // Generate notification for refugee
  if (updated.refugeeId) {
    db.createNotification({
      userId: updated.refugeeId,
      title: `Aid Request Update: ${status.toUpperCase()}`,
      message: notes || `Your ticket #${updated.id} (${updated.title || updated.serviceTitle}) is now ${status}.`,
      type: status === 'completed' ? 'success' : 'info'
    });
  }

  res.json({ success: true, request: updated });
});

export default router;
