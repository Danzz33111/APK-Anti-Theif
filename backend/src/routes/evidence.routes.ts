import { Router } from 'express';
import { evidenceController } from '../controllers/evidence.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

// POST /api/devices/:id/evidence
router.post('/:id/evidence', evidenceController.upload.bind(evidenceController));

// GET /api/evidence
router.get('/evidence', evidenceController.list.bind(evidenceController));

// GET /api/evidence/:evidenceId/download
router.get('/evidence/:evidenceId/download', evidenceController.download.bind(evidenceController));

// DELETE /api/evidence/:evidenceId
router.delete('/evidence/:evidenceId', evidenceController.remove.bind(evidenceController));

export default router;
