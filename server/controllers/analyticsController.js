import DoorLog from '../models/DoorLog.js';
import Alert from '../models/Alert.js';
import Attendance from '../models/Attendance.js';

export const getAnalytics = async (req, res, next) => {
  try {
    const monthlyData = await DoorLog.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } },
      { $limit: 12 }
    ]);

    const topUsers = await DoorLog.aggregate([
      { $group: { _id: '$userName', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    const peakHours = await DoorLog.aggregate([
      {
        $group: {
          _id: { $hour: '$createdAt' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const failedAttempts = await DoorLog.countDocuments({ success: false });

    const methodUsage = await DoorLog.aggregate([
      { $group: { _id: '$authenticationMethod', count: { $sum: 1 } } }
    ]);

    res.json({
      monthlyData,
      topUsers,
      peakHours,
      failedAttempts,
      methodUsage
    });
  } catch (error) {
    next(error);
  }
};
