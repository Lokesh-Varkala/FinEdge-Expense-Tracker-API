// src/routes/summaryRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const summaryController = require('../controllers/summaryController');

// All summary routes protected
router.use(auth);

// GET /summary → basic summary + tips (uses cache)
router.get('/', summaryController.getSummary);

// GET /summary/analytics?category=&from=&to=
router.get('/analytics', summaryController.getAnalytics);

module.exports = router;
