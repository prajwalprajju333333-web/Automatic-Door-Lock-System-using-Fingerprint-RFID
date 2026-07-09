import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema({
  companyName: { type: String, default: 'Secure Access Labs' },
  companyLogo: String,
  doorName: { type: String, default: 'Main Gate' },
  smtpHost: String,
  smtpPort: Number,
  smtpUser: String,
  smtpPass: String,
  theme: { type: String, default: 'luxury' }
}, { timestamps: true });

export default mongoose.model('Setting', settingSchema);
