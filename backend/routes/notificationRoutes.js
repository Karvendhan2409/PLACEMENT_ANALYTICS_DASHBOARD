const express = require("express");
const router = express.Router();
const notificationService = require("../services/notificationService");
const Notification = require("../models/Notification");

// Middleware to verify token (assumes auth middleware exists)
const verifyToken = require("../middleware/authMiddleware");

/**
 * GET /api/notifications - Get user notifications
 */
router.get("/", verifyToken, async (req, res) => {
  try {
    const { limit = 50, skip = 0, unreadOnly = false } = req.query;
    const notifications = await notificationService.getUserNotifications(
      req.user.id,
      {
        limit: parseInt(limit),
        skip: parseInt(skip),
        unreadOnly: unreadOnly === "true",
      }
    );
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/notifications/unread-count - Get unread notification count
 */
router.get("/unread-count", verifyToken, async (req, res) => {
  try {
    const count = await notificationService.getUnreadCount(req.user.id);
    res.json({ unreadCount: count });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * PUT /api/notifications/:id/read - Mark notification as read
 */
router.put("/:id/read", verifyToken, async (req, res) => {
  try {
    const notification = await notificationService.markAsRead(req.params.id);

    // Verify ownership
    if (notification.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    res.json(notification);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * PUT /api/notifications/mark-all-read - Mark all notifications as read
 */
router.put("/mark-all/read", verifyToken, async (req, res) => {
  try {
    await notificationService.markAllAsRead(req.user.id);
    res.json({ message: "All notifications marked as read" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * DELETE /api/notifications/:id - Delete a notification
 */
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    // Verify ownership
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      return res.status(404).json({ error: "Notification not found" });
    }

    if (notification.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await notificationService.deleteNotification(req.params.id);
    res.json({ message: "Notification deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * DELETE /api/notifications - Clear all notifications
 */
router.delete("/", verifyToken, async (req, res) => {
  try {
    await notificationService.clearAllNotifications(req.user.id);
    res.json({ message: "All notifications cleared" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
