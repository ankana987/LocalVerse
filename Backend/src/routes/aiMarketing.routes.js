import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { marketingCopySchema } from '../validators/aiMarketing.validator.js';
import { marketingCopy } from '../controllers/aiMarketing.controller.js';
const router = Router();
router.post('/marketing-copy', requireAuth, validateRequest(marketingCopySchema), marketingCopy);
export default router;
