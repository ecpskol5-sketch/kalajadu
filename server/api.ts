import express, { Request, Response } from 'express';
import { db } from './db';
import { attemptLogin, authMiddleware, invalidateSession, updateAdminCredentials } from './auth';

const router = express.Router();

// Always send fresh data to prevent stale cached text/images
router.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

// ==========================
// Authentication Endpoints
// ==========================
router.post('/auth/login', attemptLogin);

router.get('/auth/verify', authMiddleware, (req: Request, res: Response) => {
  const user = (req as any).user;
  res.json({ valid: true, user: { username: user.username, role: user.role } });
});

router.post('/auth/logout', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.substring(7) : (req.query.token as string);
  if (token) {
    invalidateSession(token);
  }
  res.json({ success: true, message: 'Logged out successfully' });
});

router.post('/auth/change-credentials', authMiddleware, (req: Request, res: Response) => {
  try {
    const { currentAdminId, currentPassword, newAdminId, newPassword } = req.body;
    if (!currentAdminId || !currentPassword || !newAdminId || !newPassword) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const updated = updateAdminCredentials(currentAdminId, currentPassword, newAdminId, newPassword);
    res.json({ success: true, message: 'Admin credentials updated successfully', admin: updated });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to update credentials' });
  }
});

// ==========================
// Consultation Requests / Orders & Tracking
// ==========================
router.get('/requests', authMiddleware, (req: Request, res: Response) => {
  const requests = db.getRequests();
  res.json(requests);
});

// Public Tracking Endpoint (Module 4)
router.get('/track/:query', (req: Request, res: Response) => {
  const found = db.getRequestByIdOrOrderId(req.params.query);
  if (!found) {
    return res.status(404).json({ error: 'Order not found. Please check your Order ID or phone number.' });
  }
  // Return safe customer order information for tracking
  res.json(found);
});

router.post('/requests', (req: Request, res: Response) => {
  const { fullName, phone } = req.body;
  if (!fullName || !phone) {
    return res.status(400).json({ error: 'Name and phone are required' });
  }
  const created = db.addRequest(req.body);
  res.status(201).json(created);
});

router.put('/requests/:id/status', authMiddleware, (req: Request, res: Response) => {
  const { status, notes, trackingStatus, trackingStep, trackingNotes, paymentStatus } = req.body;
  const updates: any = {};
  if (status !== undefined) updates.status = status;
  if (notes !== undefined) updates.notes = notes;
  if (trackingStatus !== undefined) updates.trackingStatus = trackingStatus;
  if (trackingStep !== undefined) updates.trackingStep = trackingStep;
  if (trackingNotes !== undefined) updates.trackingNotes = trackingNotes;
  if (paymentStatus !== undefined) updates.paymentStatus = paymentStatus;

  const updated = db.updateRequest(req.params.id, updates);
  if (!updated) return res.status(404).json({ error: 'Request not found' });
  res.json(updated);
});

router.delete('/requests/:id', authMiddleware, (req: Request, res: Response) => {
  const ok = db.deleteRequest(req.params.id);
  res.json({ success: ok });
});

router.delete('/requests', authMiddleware, (req: Request, res: Response) => {
  db.clearAllRequests();
  res.json({ success: true, message: 'All orders cleared' });
});

// ==========================
// Customers Management
// ==========================
router.get('/customers', authMiddleware, (req: Request, res: Response) => {
  const customers = db.getCustomers();
  res.json(customers);
});

// ==========================
// Contact Messages
// ==========================
router.get('/messages', authMiddleware, (req: Request, res: Response) => {
  const messages = db.getMessages();
  res.json(messages);
});

router.post('/messages', (req: Request, res: Response) => {
  const { name, phone, message } = req.body;
  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Name, phone and message are required' });
  }
  const created = db.addMessage(req.body);
  res.status(201).json(created);
});

router.put('/messages/:id/status', authMiddleware, (req: Request, res: Response) => {
  const { status } = req.body;
  const updated = db.updateMessage(req.params.id, { status });
  if (!updated) return res.status(404).json({ error: 'Message not found' });
  res.json(updated);
});

router.delete('/messages/:id', authMiddleware, (req: Request, res: Response) => {
  const ok = db.deleteMessage(req.params.id);
  res.json({ success: ok });
});

// ==========================
// Services Catalog
// ==========================
router.get('/services', (req: Request, res: Response) => {
  const services = db.getServices();
  res.json(services);
});

router.put('/services', authMiddleware, (req: Request, res: Response) => {
  if (!Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Expected array of services' });
  }
  const saved = db.saveServices(req.body);
  res.json(saved);
});

router.post('/services', authMiddleware, (req: Request, res: Response) => {
  const services = db.getServices();
  const newService = {
    ...req.body,
    id: req.body.id || `svc-${Date.now()}`
  };
  services.push(newService);
  db.saveServices(services);
  res.status(201).json(newService);
});

router.delete('/services/:id', authMiddleware, (req: Request, res: Response) => {
  const services = db.getServices().filter(s => s.id !== req.params.id);
  db.saveServices(services);
  res.json({ success: true });
});

// ==========================
// Testimonials
// ==========================
router.get('/testimonials', (req: Request, res: Response) => {
  const testimonials = db.getTestimonials();
  res.json(testimonials);
});

router.put('/testimonials', authMiddleware, (req: Request, res: Response) => {
  if (!Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Expected array of testimonials' });
  }
  const saved = db.saveTestimonials(req.body);
  res.json(saved);
});

router.post('/testimonials', authMiddleware, (req: Request, res: Response) => {
  const testimonials = db.getTestimonials();
  const newTestimonial = {
    ...req.body,
    id: req.body.id || `test-${Date.now()}`
  };
  testimonials.unshift(newTestimonial);
  db.saveTestimonials(testimonials);
  res.status(201).json(newTestimonial);
});

router.delete('/testimonials/:id', authMiddleware, (req: Request, res: Response) => {
  const testimonials = db.getTestimonials().filter(t => t.id !== req.params.id);
  db.saveTestimonials(testimonials);
  res.json({ success: true });
});

// ==========================
// Settings
// ==========================
router.get('/settings', (req: Request, res: Response) => {
  const settings = db.getSettings();
  res.json(settings);
});

router.put('/settings', authMiddleware, (req: Request, res: Response) => {
  const saved = db.saveSettings(req.body);
  res.json(saved);
});

// ==========================
// Media Library
// ==========================
router.get('/media', authMiddleware, (req: Request, res: Response) => {
  const media = db.getMedia();
  res.json(media);
});

router.post('/media', authMiddleware, (req: Request, res: Response) => {
  const { title, url, category } = req.body;
  if (!title || !url) {
    return res.status(400).json({ error: 'Title and URL are required' });
  }
  const item = db.addMedia({ title, url, category: category || 'other' });
  res.status(201).json(item);
});

router.delete('/media/:id', authMiddleware, (req: Request, res: Response) => {
  db.deleteMedia(req.params.id);
  res.json({ success: true });
});

// ==========================
// Reset Demo Data
// ==========================
router.post('/reset', authMiddleware, (req: Request, res: Response) => {
  db.resetAll();
  res.json({ success: true, message: 'All demo data has been reset to defaults' });
});

export default router;
