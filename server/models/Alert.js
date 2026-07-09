import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema({
  title: String,
  severity: { type: String, default: 'medium' },
  type: String,
  message: String,
  resolved: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Alert', alertSchema);
