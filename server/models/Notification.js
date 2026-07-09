import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: String,
  unread: { type: Boolean, default: true },
  type: { type: String, default: 'info' }
}, { timestamps: true });

export default mongoose.model('Notification', notificationSchema);
