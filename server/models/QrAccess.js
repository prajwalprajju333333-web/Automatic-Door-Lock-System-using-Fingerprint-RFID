import mongoose from 'mongoose';

const qrAccessSchema = new mongoose.Schema({
  visitorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Visitor' },
  code: String,
  expiry: Date,
  status: { type: String, default: 'Active' },
  usedAt: Date
}, { timestamps: true });

export default mongoose.model('QrAccess', qrAccessSchema);
