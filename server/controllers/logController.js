import DoorLog from '../models/DoorLog.js';

export const listLogs = async (req, res, next) => {
  try {
    const logs = await DoorLog.find().sort({ createdAt: -1 });
    res.json(logs);
  } catch (error) {
    next(error);
  }
};

export const createLog = async (req, res, next) => {
  try {
    const log = await DoorLog.create(req.body);
    res.status(201).json(log);
  } catch (error) {
    next(error);
  }
};
