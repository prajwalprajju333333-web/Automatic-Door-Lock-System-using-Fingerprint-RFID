import { useEffect, useState } from 'react';
import axios from 'axios';
import { FiAlertTriangle, FiCheckCircle, FiX } from 'react-icons/fi';

const AlertsPage = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await axios.get('/api/alerts/list');
        setAlerts(response.data);
      } catch (error) {
        console.error('Failed to fetch alerts', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
    const interval = setInterval(fetchAlerts, 10000);
    return () => clearInterval(interval);
  }, []);

  const markResolved = async (alertId) => {
    try {
      await axios.put(`/api/alerts/${alertId}/resolve`);
      setAlerts(alerts.filter((a) => a._id !== alertId));
    } catch (error) {
      console.error('Failed to resolve alert', error);
    }
  };

  const getSeverityColor = (severity) => {
    const colors = {
      critical: 'bg-red-100 border-red-500 text-red-700',
      high: 'bg-orange-100 border-orange-500 text-orange-700',
      medium: 'bg-yellow-100 border-yellow-500 text-yellow-700',
      low: 'bg-blue-100 border-blue-500 text-blue-700'
    };
    return colors[severity] || colors.low;
  };

  if (loading) return <div className="p-8 text-center">Loading alerts...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Security Alerts & Suspicious Activity</h2>
        <p className="text-sm text-slate-500">AI-detected anomalies, failed attempts, and system events</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-[20px] bg-white p-4 shadow-lg">
          <p className="text-sm text-slate-500">Total Active Alerts</p>
          <p className="mt-2 text-3xl font-semibold">{alerts.length}</p>
        </div>
        <div className="rounded-[20px] bg-white p-4 shadow-lg">
          <p className="text-sm text-slate-500">Critical Issues</p>
          <p className="mt-2 text-3xl font-semibold text-red-600">{alerts.filter((a) => a.severity === 'critical').length}</p>
        </div>
        <div className="rounded-[20px] bg-white p-4 shadow-lg">
          <p className="text-sm text-slate-500">Last Updated</p>
          <p className="mt-2 text-sm font-semibold">Just now</p>
        </div>
      </div>

      <div className="space-y-3">
        {alerts.length > 0 ? (
          alerts.map((alert) => (
            <div key={alert._id} className={`rounded-[20px] border-l-4 p-5 shadow-lg ${getSeverityColor(alert.severity)}`}>
              <div className="flex items-start justify-between">
                <div className="flex gap-3">
                  <FiAlertTriangle className="mt-1" size={20} />
                  <div>
                    <p className="font-semibold">{alert.title}</p>
                    <p className="mt-1 text-sm">{alert.message}</p>
                    <p className="mt-2 text-xs opacity-70">{new Date(alert.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <button onClick={() => markResolved(alert._id)} className="rounded-full p-2 hover:bg-white/20">
                  <FiX size={20} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-[20px] bg-emerald-100 p-6 text-center text-emerald-700">
            <FiCheckCircle size={32} className="mx-auto mb-2" />
            <p className="font-semibold">All Clear</p>
            <p className="text-sm">No security alerts detected</p>
          </div>
        )}
      </div>

      <div className="rounded-[20px] bg-amber-50 border border-amber-200 p-6">
        <h3 className="font-semibold text-amber-900 mb-2">🔍 AI Suspicious Activity Detection</h3>
        <ul className="text-sm text-amber-800 space-y-1">
          <li>✓ Monitors 5+ failed fingerprint attempts → Alerts & alarm</li>
          <li>✓ Detects multiple invalid RFID cards → Email notification</li>
          <li>✓ Flags unusual access hours (10 PM - 6 AM) → SMS alert</li>
          <li>✓ Captures photo on suspicious activity → Stored in database</li>
        </ul>
      </div>
    </div>
  );
};

export default AlertsPage;
