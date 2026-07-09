import { useState } from 'react';
import axios from 'axios';
import { FiAlertTriangle, FiCheck } from 'react-icons/fi';

const EmergencyPage = () => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const triggerEmergency = async (type, reason) => {
    if (!window.confirm(`Are you sure you want to trigger ${type.toUpperCase()} emergency mode?`)) return;

    setLoading(true);
    try {
      const response = await axios.post('/api/emergency/trigger', { type, reason });
      setStatus({ success: true, message: response.data.message });
      setTimeout(() => setStatus(null), 5000);
    } catch (error) {
      setStatus({ success: false, message: error.response?.data?.message || 'Failed to trigger emergency' });
    } finally {
      setLoading(false);
    }
  };

  const emergencies = [
    { type: 'fire', label: '🔥 Fire Detected', description: 'Auto-unlock all doors and alert authorities', color: 'red' },
    { type: 'smoke', label: '💨 Smoke Detected', description: 'Activate smoke alarms and unlock emergency exits', color: 'orange' },
    { type: 'earthquake', label: '🌍 Earthquake', description: 'Release all locks for safe evacuation', color: 'amber' }
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-[20px] bg-red-50 border-l-4 border-red-500 p-6">
        <h2 className="text-2xl font-semibold text-red-900 flex items-center gap-2">
          <FiAlertTriangle /> Emergency Control
        </h2>
        <p className="text-sm text-red-800 mt-2">Trigger emergency protocols to automatically unlock all doors and notify authorities</p>
      </div>

      {status && (
        <div className={`rounded-[20px] p-4 ${status.success ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
          {status.message}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {emergencies.map((emergency) => (
          <div key={emergency.type} className={`rounded-[20px] border-2 border-${emergency.color}-200 bg-${emergency.color}-50 p-6`}>
            <p className="text-2xl mb-2">{emergency.label}</p>
            <p className="text-sm text-slate-600 mb-4">{emergency.description}</p>
            <button
              onClick={() => triggerEmergency(emergency.type, `${emergency.type} emergency triggered`)}
              disabled={loading}
              className={`w-full rounded-full px-4 py-3 font-semibold text-white transition ${
                emergency.color === 'red'
                  ? 'bg-red-600 hover:bg-red-700'
                  : emergency.color === 'orange'
                    ? 'bg-orange-600 hover:bg-orange-700'
                    : 'bg-amber-600 hover:bg-amber-700'
              }`}
            >
              {loading ? 'Processing...' : 'Activate'}
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-[20px] bg-slate-50 border border-slate-200 p-6">
        <h3 className="text-lg font-semibold mb-4">Emergency Protocols</h3>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <FiCheck className="text-emerald-600 mt-1" />
            <div>
              <p className="font-semibold">Automatic Door Unlock</p>
              <p className="text-sm text-slate-600">All access points unlock instantly</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <FiCheck className="text-emerald-600 mt-1" />
            <div>
              <p className="font-semibold">Email Alerts</p>
              <p className="text-sm text-slate-600">Admin and security team notified immediately</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <FiCheck className="text-emerald-600 mt-1" />
            <div>
              <p className="font-semibold">Event Logging</p>
              <p className="text-sm text-slate-600">Reason and timestamp recorded in system</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyPage;
