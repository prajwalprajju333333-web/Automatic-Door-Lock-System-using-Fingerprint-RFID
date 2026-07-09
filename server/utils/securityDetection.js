import Alert from '../models/Alert.js';
import DoorLog from '../models/DoorLog.js';
import Visitor from '../models/Visitor.js';

// Detect suspicious activity
export const detectSuspiciousActivity = async (userId, method, success) => {
  if (success) return;

  const oneHourAgo = new Date(Date.now() - 3600000);
  const recentFailures = await DoorLog.countDocuments({
    userName: userId,
    authenticationMethod: method,
    success: false,
    createdAt: { $gte: oneHourAgo }
  });

  if (recentFailures >= 5) {
    const alert = await Alert.create({
      title: `Multiple ${method} failures detected`,
      severity: 'high',
      type: 'suspicious_activity',
      message: `User ${userId} failed ${method} authentication 5+ times in the last hour`
    });

    // TODO: Send email, SMS, trigger alarm, capture photo
    return alert;
  }
};

export const checkUnusualAccess = async (userId) => {
  const now = new Date();
  const hour = now.getHours();

  if (hour >= 22 || hour <= 6) {
    const lastLog = await DoorLog.findOne({ userName: userId }).sort({ createdAt: -1 });
    if (lastLog) {
      await Alert.create({
        title: 'Unusual access time detected',
        severity: 'medium',
        type: 'unusual_time',
        message: `Access attempt by ${userId} at ${hour}:00 (unusual hour)`
      });
    }
  }
};
