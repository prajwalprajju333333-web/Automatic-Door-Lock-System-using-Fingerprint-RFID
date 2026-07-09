import { useEffect, useState } from 'react';
import axios from 'axios';
import { FiBell, FiAlertCircle, FiCheckCircle, FiUser, FiLock } from 'react-icons/fi';

const LiveDashboardPage = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const alertResponse = await axios.get('/api/alerts/list');
        setAlerts(alertResponse.data);
      } catch (error) {
        console.error('Failed to fetch alerts', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
    const interval = setInterval(fetchAlerts, 5000);
    return () => clearInterval(interval);
  }, []);

  // Match dashboard stats
  const data = {
    logs: 184,
    employees: 45,
    alerts: 3,
    devices: 8
  };

  const stats = [
    { label: "Today's Entries", value: data.logs, icon: FiUser, color: 'emerald' },
    { label: 'Successful Access', value: data.employees, icon: FiCheckCircle, color: 'emerald' },
    { label: 'Failed Attempts', value: data.alerts, icon: FiAlertCircle, color: 'rose' },
    { label: 'Connected Devices', value: data.devices, icon: FiLock, color: 'blue' }
  ];

  if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colorMap = { emerald: 'bg-emerald-100 text-emerald-700', rose: 'bg-rose-100 text-rose-700', blue: 'bg-blue-100 text-blue-700' };
          return (
            <div key={stat.label} className="rounded-[20px] bg-white p-5 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="mt-2 text-3xl font-semibold">{stat.value}</p>
                </div>
                <div className={`rounded-full p-3 ${colorMap[stat.color]}`}>
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <div className="rounded-[20px] bg-white p-6 shadow-lg">
          <h3 className="mb-4 text-xl font-semibold">Door Status</h3>
          <div className="space-y-3">
            <div className="rounded-2xl border-l-4 border-emerald-500 bg-emerald-50 p-4">
              <p className="font-semibold">Main Gate</p>
              <p className="text-sm text-slate-600">Status: Locked • Last access: 10 mins ago</p>
            </div>
            <div className="rounded-2xl border-l-4 border-emerald-500 bg-emerald-50 p-4">
              <p className="font-semibold">Front Door</p>
              <p className="text-sm text-slate-600">Status: Locked • Last access: 2 hours ago</p>
            </div>
            <div className="rounded-2xl border-l-4 border-rose-500 bg-rose-50 p-4">
              <p className="font-semibold">Side Gate</p>
              <p className="text-sm text-slate-600">Status: Offline • Check WiFi connection</p>
            </div>
          </div>
        </div>

        <div className="rounded-[20px] bg-white p-6 shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Active Alerts</h3>
            <span className="rounded-full bg-rose-100 px-3 py-1 text-sm font-semibold text-rose-700">{alerts.length}</span>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {alerts.length > 0 ? (
              alerts.slice(0, 5).map((alert) => (
                <div key={alert._id} className="rounded-2xl border border-rose-200 bg-rose-50 p-3">
                  <p className="text-sm font-semibold text-rose-700">{alert.title}</p>
                  <p className="text-xs text-rose-600 mt-1">{alert.message}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">No active alerts</p>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-[20px] bg-gradient-to-r from-[#a0522d] to-[#c19a6b] p-6 text-white shadow-lg">
        <h3 className="text-lg font-semibold mb-2">System Health</h3>
        <p className="text-sm opacity-90">All systems operational. Last check: Just now</p>
        <div className="mt-4 flex gap-2">
          <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#a0522d]">View Details</button>
          <button className="rounded-full border border-white px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">System Settings</button>
        </div>
      </div>
    </div>
  );
};

export default LiveDashboardPage;

