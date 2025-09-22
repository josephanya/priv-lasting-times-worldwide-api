import { Router } from 'express';
import { SubmissionController } from '../controllers/submissionController';
import { submitLimiter } from '../middleware/rateLimiter';
import { validateSubmission } from '../middleware/validation';

const router = Router();

router.post('/', submitLimiter, validateSubmission, SubmissionController.submitTime);

export default router;