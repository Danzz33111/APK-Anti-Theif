import { Router } from 'express';
import { securityController } from '../controllers/security.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

// POST /api/devices/:id/security/events
router.post(
  '/:id/security/events',
  securityController.createEvent.bind(securityController)
);

// GET /api/security/events  (all devices of user)
router.get(
  '/events',
  securityController.listEvents.bind(securityController)
);

// PATCH /api/security/events/:eventId/review
router.patch(
  '/events/:eventId/review',
  securityController.markReviewed.bind(securityController)
);

export default router;
