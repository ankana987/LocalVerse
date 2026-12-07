const express = require('express');
const requireAuth = require('../middleware/auth');
const validateRequest = require('../middleware/validateRequest');
const { createGroupBuySchema } = require('../validators/groupBuy.validator');
const controller = require('../controllers/groupBuy.controller');

const router = express.Router();
router.get('/', controller.list);
router.get('/:id', controller.getOne);
router.post('/', requireAuth, validateRequest(createGroupBuySchema), controller.create);
router.post('/:id/join', requireAuth, controller.join);

module.exports = router;
