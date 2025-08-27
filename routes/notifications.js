const express = require('express');
const router = express.Router();
const {
  createNotification,
  getUserNotifications
} = require('../controllers/notificationController');

// 🔔 Send notification
router.post('/notifications', createNotification);

// 📬 Fetch notifications by user
router.get('/notifications/:userId', getUserNotifications);

module.exports = router;
