import Attendance from '../models/Attendance.js';
import Visitor from '../models/Visitor.js';
import DoorLog from '../models/DoorLog.js';

export const getReports = async (req, res, next) => {
  try {
    const [attendance, visitors, logs] = await Promise.all([
      Attendance.find().limit(20),
      Visitor.find().limit(20),
      DoorLog.find().limit(20)
    ]);

    res.json({ attendance, visitors, logs });
  } catch (error) {
    next(error);
  }
};
