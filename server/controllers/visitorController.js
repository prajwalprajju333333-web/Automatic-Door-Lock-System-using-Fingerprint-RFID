import Visitor from '../models/Visitor.js';
import bcrypt from 'bcryptjs';

export const listVisitors = async (req, res, next) => {
  try {
    const visitors = await Visitor.find().sort({ createdAt: -1 });
    res.json(visitors);
  } catch (error) {
    next(error);
  }
};

export const createVisitor = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (payload.password) payload.password = await bcrypt.hash(payload.password, 10);
    const visitor = await Visitor.create(payload);
    res.status(201).json(visitor);
  } catch (error) {
    next(error);
  }
};

export const updateVisitor = async (req, res, next) => {
  try {
    const visitor = await Visitor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(visitor);
  } catch (error) {
    next(error);
  }
};

export const deleteVisitor = async (req, res, next) => {
  try {
    await Visitor.findByIdAndDelete(req.params.id);
    res.json({ message: 'Visitor deleted' });
  } catch (error) {
    next(error);
  }
};
