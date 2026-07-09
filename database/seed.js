import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from '../server/config/db.js';
import Admin from '../server/models/Admin.js';
import Employee from '../server/models/Employee.js';
import Visitor from '../server/models/Visitor.js';
import Device from '../server/models/Device.js';
import DoorLog from '../server/models/DoorLog.js';
import Alert from '../server/models/Alert.js';
import Attendance from '../server/models/Attendance.js';

dotenv.config();

const seed = async () => {
  await connectDB();
  const adminExists = await Admin.exists({ email: 'admin@secureaccess.com' });
  if (!adminExists) {
    const password = await bcrypt.hash('admin123', 10);
    await Admin.create({ fullName: 'Default Admin', email: 'admin@secureaccess.com', password, role: 'admin' });
  }
  if ((await Employee.countDocuments()) === 0) {
    await Employee.create({ fullName: 'Asha Patel', email: 'asha@secureaccess.com', password: await bcrypt.hash('employee123', 10), department: 'Operations', designation: 'Security Lead' });
  }
  if ((await Visitor.countDocuments()) === 0) {
    await Visitor.create({ fullName: 'Daniel Green', email: 'daniel@guest.com', purpose: 'Client Meeting', status: 'Approved', approved: true, qrCode: 'QR-1001' });
  }
  if ((await Device.countDocuments()) === 0) {
    await Device.create({ name: 'Main Gate Node', location: 'North Entrance', battery: 88, temperature: 24, network: 'Wi-Fi 6' });
  }
  if ((await DoorLog.countDocuments()) === 0) {
    await DoorLog.create({ userName: 'Asha Patel', role: 'admin', authenticationMethod: 'Fingerprint', doorStatus: 'Open', location: 'Main Gate', ipAddress: '192.168.0.11', success: true });
  }
  if ((await Alert.countDocuments()) === 0) {
    await Alert.create({ title: 'Unauthorized access attempt', severity: 'high', type: 'security', message: 'Repeated invalid RFID attempts detected' });
  }
  if ((await Attendance.countDocuments()) === 0) {
    await Attendance.create({ userName: 'Asha Patel', role: 'admin', method: 'Fingerprint', date: new Date().toISOString().slice(0, 10), time: '08:42', location: 'Main Gate', status: 'Present' });
  }
  console.log('Seed completed');
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
