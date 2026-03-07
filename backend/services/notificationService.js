const Notification = require("../models/Notification");
const User = require("../models/User");
const { sendEmailNotification } = require("./emailService");

/**
 * Create and send a notification
 * @param {Object} options - Notification options
 * @param {string|Array} options.userId - User ID or array of user IDs
 * @param {string} options.type - Notification type
 * @param {string} options.title - Notification title
 * @param {string} options.message - Notification message
 * @param {string} options.relatedId - Related resource ID
 * @param {string} options.relatedType - Related resource type
 * @param {boolean} options.sendEmail - Whether to send email
 * @param {string} options.actionUrl - URL for action link in email
 */
const createNotification = async (options) => {
  const {
    userId,
    type,
    title,
    message,
    relatedId = null,
    relatedType = null,
    sendEmail = true,
    actionUrl = null,
  } = options;

  try {
    // Handle multiple user IDs
    const userIds = Array.isArray(userId) ? userId : [userId];

    const notifications = [];

    for (const uId of userIds) {
      // Create notification
      const notification = new Notification({
        userId: uId,
        type,
        title,
        message,
        relatedId,
        relatedType,
      });

      await notification.save();
      notifications.push(notification);

      // Send email if configured
      if (sendEmail) {
        try {
          const user = await User.findById(uId);
          if (user && user.email && user.emailNotificationsEnabled !== false) {
            const emailSent = await sendEmailNotification({
              to: user.email,
              subject: title,
              title,
              message,
              actionUrl,
            });

            if (emailSent) {
              notification.emailSent = true;
              await notification.save();
            }
          }
        } catch (error) {
          console.error("Error sending email for notification:", error);
        }
      }
    }

    return notifications;
  } catch (error) {
    console.error("Error creating notification:", error);
    throw error;
  }
};

/**
 * Get user notifications
 * @param {string} userId - User ID
 * @param {Object} options - Query options
 * @returns {Promise<Array>}
 */
const getUserNotifications = async (userId, options = {}) => {
  const { limit = 50, skip = 0, unreadOnly = false } = options;

  try {
    let query = { userId };

    if (unreadOnly) {
      query.read = false;
    }

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip)
      .populate("relatedId");

    return notifications;
  } catch (error) {
    console.error("Error fetching notifications:", error);
    throw error;
  }
};

/**
 * Mark notification as read
 * @param {string} notificationId - Notification ID
 * @returns {Promise<Object>}
 */
const markAsRead = async (notificationId) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      notificationId,
      { read: true },
      { new: true }
    );
    return notification;
  } catch (error) {
    console.error("Error marking notification as read:", error);
    throw error;
  }
};

/**
 * Mark all notifications as read for a user
 * @param {string} userId - User ID
 * @returns {Promise}
 */
const markAllAsRead = async (userId) => {
  try {
    await Notification.updateMany({ userId, read: false }, { read: true });
  } catch (error) {
    console.error("Error marking all notifications as read:", error);
    throw error;
  }
};

/**
 * Get unread notification count
 * @param {string} userId - User ID
 * @returns {Promise<number>}
 */
const getUnreadCount = async (userId) => {
  try {
    const count = await Notification.countDocuments({
      userId,
      read: false,
    });
    return count;
  } catch (error) {
    console.error("Error getting unread count:", error);
    return 0;
  }
};

/**
 * Delete a notification
 * @param {string} notificationId - Notification ID
 * @returns {Promise}
 */
const deleteNotification = async (notificationId) => {
  try {
    await Notification.findByIdAndDelete(notificationId);
  } catch (error) {
    console.error("Error deleting notification:", error);
    throw error;
  }
};

/**
 * Clear all notifications for a user
 * @param {string} userId - User ID
 * @returns {Promise}
 */
const clearAllNotifications = async (userId) => {
  try {
    await Notification.deleteMany({ userId });
  } catch (error) {
    console.error("Error clearing notifications:", error);
    throw error;
  }
};

module.exports = {
  createNotification,
  getUserNotifications,
  markAsRead,
  markAllAsRead,
  getUnreadCount,
  deleteNotification,
  clearAllNotifications,
};
