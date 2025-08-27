const Notification = require('../models/Notification');

// 📮 Create a new notification
exports.createNotification = async (req, res) => {
  try {
    const { userId, message, type } = req.body;

    const newNotification = new Notification({
      userId,
      message,
      type,
      read: false,
      createdAt: new Date()
    });

    const saved = await newNotification.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: "Error creating notification", error: error.message });
  }
};

// 📥 Get all notifications for a user
exports.getUserNotifications = async (req, res) => {
  try {
    const { userId } = req.params;
    const notifications = await Notification.find({ userId });
    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching notifications", error: error.message });
  }
};
