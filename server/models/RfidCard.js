import mongoose from 'mongoose';

const rfidCardSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' },
  cardId: String,
  status: { type: String, default: 'Assigned' },
  lastUsed: Date
}, { timestamps: true });

export default mongoose.model('RfidCard', rfidCardSchema);
