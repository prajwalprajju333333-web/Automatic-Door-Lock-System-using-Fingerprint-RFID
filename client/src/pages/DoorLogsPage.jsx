const logs = [
  { user: 'Asha Patel', role: 'Admin', method: 'Fingerprint', location: 'Main Gate', success: true, time: '08:42' },
  { user: 'Guest #21', role: 'Visitor', method: 'QR', location: 'Lobby', success: false, time: '09:12' },
  { user: 'Ravi Menon', role: 'Employee', method: 'RFID', location: 'West Wing', success: true, time: '09:31' }
];

const DoorLogsPage = () => {
  return (
    <div className="rounded-[24px] bg-white p-6 shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold">Door Event Logs</h2>
        <p className="text-sm text-slate-500">Every authentication event is stored in MongoDB and can be reviewed in real time.</p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#fcf7f2] text-slate-700">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Method</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={`${log.user}-${log.time}`} className="border-t border-slate-100">
                <td className="px-4 py-3 font-medium">{log.user}</td>
                <td className="px-4 py-3">{log.role}</td>
                <td className="px-4 py-3">{log.method}</td>
                <td className="px-4 py-3">{log.location}</td>
                <td className="px-4 py-3">{log.time}</td>
                <td className="px-4 py-3"><span className={`rounded-full px-3 py-1 text-sm ${log.success ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>{log.success ? 'Success' : 'Failure'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DoorLogsPage;
