import mongoose from 'mongoose';

const visitorSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, lowercase: true },
  phone: String,
  purpose: String,
  role: { type: String, default: 'visitor' },
  password: String,
  status: { type: String, default: 'Pending' },
  qrCode: String,
  qrExpiry: Date,
  entryTime: Date,
  exitTime: Date,
  profilePhoto: String,
  approved: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Visitor', visitorSchema);
