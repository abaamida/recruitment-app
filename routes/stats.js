const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');

// 📊 Platform-wide stats
router.get('/platform', statsController.getPlatformStats);

// 👤 Recruiter-specific stats
router.get('/user/:recruiterId', statsController.getUserStats);

module.exports = router;
