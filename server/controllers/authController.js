import bcrypt from 'bcryptjs';
import Admin from '../models/Admin.js';
import Employee from '../models/Employee.js';
import Visitor from '../models/Visitor.js';
import generateToken from '../utils/generateToken.js';
import { sendMail } from '../utils/emailService.js';

export const login = async (req, res, next) => {
  try {
    const { email, password, role = 'admin' } = req.body;
    const modelMap = { admin: Admin, employee: Employee, visitor: Visitor };
    const Model = modelMap[role];
    if (!Model) return res.status(400).json({ message: 'Unsupported role' });

    const user = await Model.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    if (!user.password) return res.status(401).json({ message: 'Password not set' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = generateToken(user._id, role);
    res.json({
      token,
      user: {
        id: user._id,
        role,
        fullName: user.fullName || user.fullName || user.name,
        email: user.email
      }
    });
  } catch (error) {
    next(error);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await Admin.findOne({ email }) || await Employee.findOne({ email }) || await Visitor.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });
    await sendMail({
      to: email,
      subject: 'Password reset request',
      html: '<p>Use the reset link in the app to change your password.</p>'
    });
    res.json({ message: 'Reset instructions sent' });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await Admin.findOne({ email }) || await Employee.findOne({ email }) || await Visitor.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.password = await bcrypt.hash(password, 10);
    await user.save();
    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    next(error);
  }
};
