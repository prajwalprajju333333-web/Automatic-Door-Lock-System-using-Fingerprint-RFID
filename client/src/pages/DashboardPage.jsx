const stats = [
  { label: 'Today\'s Entries', value: '184', change: '+12%' },
  { label: 'Visitors', value: '23', change: '+8%' },
  { label: 'Connected Devices', value: '8', change: '+2' },
  { label: 'Unauthorized Attempts', value: '3', change: '-1' }
];

const activities = [
  { name: 'Asha Patel', method: 'Fingerprint', status: 'Approved', time: '08:42' },
  { name: 'Ravi Menon', method: 'RFID', status: 'Approved', time: '09:01' },
  { name: 'Guest #17', method: 'QR', status: 'Pending', time: '09:18' }
];

const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="rounded-[24px] bg-white p-5 shadow-lg">
            <p className="text-sm text-slate-500">{item.label}</p>
            <div className="mt-3 flex items-end justify-between">
              <h3 className="text-3xl font-semibold text-slate-800">{item.value}</h3>
              <span className="rounded-full bg-[#f3e2d2] px-3 py-1 text-sm text-[#a0522d]">{item.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-[24px] bg-white p-6 shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold">Access Overview</h3>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-700">System Healthy</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {['Fingerprint', 'RFID', 'QR'].map((mode) => (
              <div key={mode} className="rounded-2xl border border-slate-100 bg-[#fcf7f2] p-4">
                <p className="text-sm text-slate-500">{mode}</p>
                <p className="mt-2 text-2xl font-semibold">{mode === 'Fingerprint' ? '62%' : mode === 'RFID' ? '24%' : '14%'}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[24px] bg-white p-6 shadow-lg">
          <h3 className="text-xl font-semibold">Live Notifications</h3>
          <div className="mt-4 space-y-3">
            {activities.map((item) => (
              <div key={item.name} className="rounded-2xl border border-slate-100 p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{item.name}</p>
                  <span className="text-sm text-slate-500">{item.time}</span>
                </div>
                <p className="text-sm text-slate-500">{item.method} • {item.status}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
