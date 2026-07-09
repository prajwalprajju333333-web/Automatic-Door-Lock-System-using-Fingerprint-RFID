import mongoose from 'mongoose';

const fingerprintSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' },
  fingerprintId: String,
  status: { type: String, default: 'Assigned' },
  lastUsed: Date
}, { timestamps: true });

export default mongoose.model('Fingerprint', fingerprintSchema);
