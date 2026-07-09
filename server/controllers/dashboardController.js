import Admin from '../models/Admin.js';
import Employee from '../models/Employee.js';
import Visitor from '../models/Visitor.js';
import DoorLog from '../models/DoorLog.js';
import Alert from '../models/Alert.js';
import Device from '../models/Device.js';
import Attendance from '../models/Attendance.js';

export const getDashboard = async (req, res, next) => {
  try {
    const [admins, employees, visitors, logs, alerts, devices, attendance] = await Promise.all([
      Admin.countDocuments(),
      Employee.countDocuments(),
      Visitor.countDocuments(),
      DoorLog.countDocuments(),
      Alert.countDocuments({ resolved: false }),
      Device.countDocuments(),
      Attendance.countDocuments()
    ]);

    res.json({
      summary: {
        admins,
        employees,
        visitors,
        logs,
        alerts,
        devices,
        attendance
      },
      status: 'healthy'
    });
  } catch (error) {
    next(error);
  }
};
