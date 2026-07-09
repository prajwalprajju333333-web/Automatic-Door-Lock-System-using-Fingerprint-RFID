const ReportsPage = () => {
  return (
    <div className="space-y-6">
      <div className="rounded-[24px] bg-white p-6 shadow-lg">
        <h2 className="text-2xl font-semibold">Reports & Analytics</h2>
        <p className="mt-2 text-sm text-slate-500">Attendance, visitor, and security reports are prepared for export to CSV and PDF.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {['Attendance Report', 'Visitor Report', 'Security Report'].map((title) => (
          <div key={title} className="rounded-[24px] bg-white p-6 shadow-lg">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-slate-500">Executive summary for secure access review.</p>
            <button className="mt-4 rounded-full bg-[#c19a6b] px-4 py-2 text-sm text-white">Export</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsPage;
