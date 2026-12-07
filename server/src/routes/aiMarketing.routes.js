const express = require('express');
const requireAuth = require('../middleware/auth');
const validateRequest = require('../middleware/validateRequest');
const { marketingCopySchema } = require('../validators/aiMarketing.validator');
const { marketingCopy } = require('../controllers/aiMarketing.controller');

const router = express.Router();
router.post('/marketing-copy', requireAuth, validateRequest(marketingCopySchema), marketingCopy);

module.exports = router;
