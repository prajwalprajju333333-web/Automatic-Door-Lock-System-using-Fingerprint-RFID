import mongoose from 'mongoose';

const doorLogSchema = new mongoose.Schema({
  userName: String,
  role: String,
  authenticationMethod: String,
  date: String,
  time: String,
  doorStatus: String,
  location: String,
  ipAddress: String,
  success: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('DoorLog', doorLogSchema);
