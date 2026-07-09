import Alert from '../models/Alert.js';
import DoorLog from '../models/DoorLog.js';
import { sendMail } from '../utils/emailService.js';

export const triggerEmergency = async (req, res, next) => {
  try {
    const { type, reason } = req.body; // fire, smoke, earthquake

    const alert = await Alert.create({
      title: `Emergency: ${type.toUpperCase()} detected`,
      severity: 'critical',
      type: `emergency_${type}`,
      message: `${reason}. All doors unlocked automatically.`
    });

    // Log emergency unlock
    await DoorLog.create({
      userName: 'SYSTEM',
      role: 'system',
      authenticationMethod: 'Emergency Override',
      doorStatus: 'UNLOCKED',
      location: 'ALL',
      success: true
    });

    // Send critical email
    await sendMail({
      to: 'admin@secureaccess.com',
      subject: `🚨 EMERGENCY ALERT: ${type.toUpperCase()}`,
      html: `<h2 style="color:red;">EMERGENCY DETECTED</h2><p>${reason}</p><p>All doors have been unlocked.</p>`
    });

    res.json({ message: 'Emergency triggered, all doors unlocked' });
  } catch (error) {
    next(error);
  }
};
