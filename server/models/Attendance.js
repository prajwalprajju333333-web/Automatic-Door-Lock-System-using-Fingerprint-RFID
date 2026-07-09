import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, refPath: 'userModel' },
  userModel: { type: String, enum: ['Employee', 'Visitor', 'Admin'] },
  userName: String,
  role: String,
  method: { type: String, default: 'Fingerprint' },
  date: { type: String, required: true },
  time: String,
  location: String,
  status: { type: String, default: 'Present' }
}, { timestamps: true });

export default mongoose.model('Attendance', attendanceSchema);
