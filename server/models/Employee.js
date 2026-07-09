import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, default: 'employee' },
  department: String,
  designation: String,
  phone: String,
  address: String,
  status: { type: String, default: 'Active' },
  profilePhoto: String,
  fingerprintId: String,
  rfidCardId: String,
  accessLevel: { type: String, default: 'standard' }
}, { timestamps: true });

export default mongoose.model('Employee', employeeSchema);
