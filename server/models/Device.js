import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, default: 'ESP32' },
  location: String,
  status: { type: String, default: 'Online' },
  wifiStatus: { type: String, default: 'Connected' },
  fingerprintStatus: { type: String, default: 'Ready' },
  rfidStatus: { type: String, default: 'Ready' },
  battery: Number,
  temperature: Number,
  network: String,
  lastSeen: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Device', deviceSchema);
