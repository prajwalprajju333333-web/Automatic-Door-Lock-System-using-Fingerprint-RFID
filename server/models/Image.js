import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema({
  label: String,
  url: String,
  type: { type: String, default: 'capture' },
  capturedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Image', imageSchema);
