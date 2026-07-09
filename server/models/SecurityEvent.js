import mongoose from 'mongoose';

const securityEventSchema = new mongoose.Schema({
  title: String,
  description: String,
  severity: { type: String, default: 'medium' },
  resolved: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('SecurityEvent', securityEventSchema);
