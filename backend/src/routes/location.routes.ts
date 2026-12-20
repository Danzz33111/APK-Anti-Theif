import { Router } from 'express';
import { locationController } from '../controllers/location.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

// POST /api/devices/:id/location
router.post('/:id/location', locationController.postLocation.bind(locationController));

// POST /api/devices/:id/location/batch  (for offline queue)
router.post('/:id/location/batch', locationController.postBatch.bind(locationController));

// GET /api/devices/:id/location/latest
router.get('/:id/location/latest', locationController.getLatest.bind(locationController));

// GET /api/devices/:id/location/history
router.get('/:id/location/history', locationController.getHistory.bind(locationController));

export default router;
