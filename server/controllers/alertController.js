import Alert from '../models/Alert.js';
import Notification from '../models/Notification.js';

export const getAlerts = async (req, res, next) => {
  try {
    const alerts = await Alert.find({ resolved: false }).sort({ createdAt: -1 }).limit(20);
    res.json(alerts);
  } catch (error) {
    next(error);
  }
};

export const markAlertResolved = async (req, res, next) => {
  try {
    const alert = await Alert.findByIdAndUpdate(req.params.id, { resolved: true }, { new: true });
    res.json(alert);
  } catch (error) {
    next(error);
  }
};

export const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 }).limit(50);
    const unreadCount = await Notification.countDocuments({ unread: true });
    res.json({ notifications, unreadCount });
  } catch (error) {
    next(error);
  }
};

export const markNotificationRead = async (req, res, next) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { unread: false });
    res.json({ message: 'Marked as read' });
  } catch (error) {
    next(error);
  }
};
