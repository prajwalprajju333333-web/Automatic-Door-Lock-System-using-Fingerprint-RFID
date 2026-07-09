import Attendance from '../models/Attendance.js';
import DoorLog from '../models/DoorLog.js';
import Visitor from '../models/Visitor.js';

export const askAssistant = async (req, res, next) => {
  try {
    const { question } = req.body;
    const lower = question.toLowerCase();

    if (lower.includes('who entered today')) {
      const today = new Date().toISOString().slice(0, 10);
      const count = await Attendance.countDocuments({ date: today });
      return res.json({ answer: `Today ${count} accesses were recorded.` });
    }

    if (lower.includes('failed login') || lower.includes('failed logins')) {
      const failed = await DoorLog.countDocuments({ success: false });
      return res.json({ answer: `There are ${failed} failed authentication events recorded.` });
    }

    if (lower.includes('visitor')) {
      const visitors = await Visitor.countDocuments();
      return res.json({ answer: `There are ${visitors} visitors in the system.` });
    }

    res.json({ answer: 'I can summarize attendance, visitor counts, and failed entries from MongoDB.' });
  } catch (error) {
    next(error);
  }
};
