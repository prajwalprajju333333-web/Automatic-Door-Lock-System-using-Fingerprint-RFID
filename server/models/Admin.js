import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, default: 'admin' },
  phone: String,
  department: String,
  status: { type: String, default: 'Active' }
}, { timestamps: true });

export default mongoose.model('Admin', adminSchema);
