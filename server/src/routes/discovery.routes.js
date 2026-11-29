const express = require('express');
const discoveryController = require('../controllers/discovery.controller');

const router = express.Router();

router.get('/', discoveryController.searchBusinesses);

module.exports = router;
