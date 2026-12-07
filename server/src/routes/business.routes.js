const express = require('express');
const businessController = require('../controllers/business.controller');
const validateObjectId = require('../middleware/validateObjectId');
const requireAuth = require('../middleware/auth');

const router = express.Router();

router.post('/', requireAuth.optionalAuth, businessController.createBusiness);
router.get('/', businessController.listBusinesses);
router.get('/:id', validateObjectId('id'), businessController.getBusiness);
router.put('/:id', validateObjectId('id'), businessController.updateBusiness);

module.exports = router;
