import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import employeeRoutes from './routes/employeeRoutes.js';
import visitorRoutes from './routes/visitorRoutes.js';
import deviceRoutes from './routes/deviceRoutes.js';
import logRoutes from './routes/logRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import emergencyRoutes from './routes/emergencyRoutes.js';
import alertRoutes from './routes/alertRoutes.js';
import errorHandler from './middleware/errorHandler.js';
import Admin from './models/Admin.js';
import Device from './models/Device.js';
import Alert from './models/Alert.js';
import Notification from './models/Notification.js';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/visitors', visitorRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/logs', logRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/alerts', alertRoutes);

// Serve client build when in production
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
if (process.env.NODE_ENV === 'production') {
  const clientBuildPath = path.join(__dirname, '..', 'client', 'dist');
  app.use(express.static(clientBuildPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientBuildPath, 'index.html'));
  });
}

app.use(errorHandler);

const seedDefaults = async () => {
  const adminExists = await Admin.exists({ email: 'admin@secureaccess.com' });
  if (!adminExists) {
    const hashed = await bcrypt.hash('admin123', 10);
    await Admin.create({ fullName: 'Default Admin', email: 'admin@secureaccess.com', password: hashed, role: 'admin' });
  }

  const sampleDevice = await Device.findOne({ name: 'Main Gate Node' });
  if (!sampleDevice) {
    await Device.create({ name: 'Main Gate Node', location: 'North Entrance', battery: 88, temperature: 24, network: 'Wi-Fi 6' });
  }

  const alertCount = await Alert.countDocuments();
  if (alertCount === 0) {
    await Alert.create({ title: 'Repeated invalid RFID attempts', severity: 'high', type: 'security', message: 'Three invalid RFID attempts detected at west wing' });
  }

  const notificationCount = await Notification.countDocuments();
  if (notificationCount === 0) {
    await Notification.create({ title: 'Door unlocked remotely', message: 'Security access granted', type: 'success' });
  }
};

connectDB().then(() => {
  seedDefaults();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
