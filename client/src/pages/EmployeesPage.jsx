const residents = [
  { name: 'Asha Patel', role: 'Owner', relationship: 'Primary Owner', accessLevel: 'Full Access', status: 'Active', fingerprintRegistered: true },
  { name: 'Rohan Verma', role: 'Family Member', relationship: 'Spouse', accessLevel: 'Full Access', status: 'Active', fingerprintRegistered: true },
  { name: 'Neha Rao', role: 'Household Staff', relationship: 'Housekeeper', accessLevel: 'Limited', status: 'Active', fingerprintRegistered: false }
];

const EmployeesPage = () => {
  return (
    <div className="space-y-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold">Household Members & Staff</h2>
          <p className="text-sm text-slate-500">Manage residents, family members, and household staff access permissions.</p>
        </div>
        <button className="rounded-full bg-[#c19a6b] px-4 py-2 font-semibold text-white">+ Add Member</button>
      </div>

      <div className="grid gap-4">
        {residents.map((member) => (
          <div key={member.name} className="rounded-[20px] bg-white p-5 shadow-lg border border-slate-100">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Name</p>
                <p className="mt-1 font-semibold">{member.name}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Role</p>
                <p className="mt-1 text-sm font-semibold">{member.role}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Relationship</p>
                <p className="mt-1 text-sm">{member.relationship}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Access Level</p>
                <span className={`mt-1 inline-block rounded-full px-3 py-1 text-sm font-semibold ${member.accessLevel === 'Full Access' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                  {member.accessLevel}
                </span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Status</p>
                <span className={`mt-1 inline-block rounded-full px-3 py-1 text-sm font-semibold ${member.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                  {member.status}
                </span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Fingerprint</p>
                <p className={`mt-1 text-sm font-semibold ${member.fingerprintRegistered ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {member.fingerprintRegistered ? '✓ Registered' : '⊘ Not Registered'}
                </p>
              </div>
            </div>
            <div className="mt-3 flex gap-2 border-t border-slate-100 pt-3">
              <button className="text-sm font-semibold text-[#c19a6b] hover:text-[#a0522d]">Edit Access</button>
              <button className="text-sm font-semibold text-slate-500 hover:text-slate-700">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-[20px] bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 p-6">
        <h3 className="font-semibold text-blue-900 mb-3">👥 Access Level Guide</h3>
        <div className="grid md:grid-cols-2 gap-3 text-sm text-blue-800">
          <div>
            <p className="font-semibold">Full Access</p>
            <p>Owners & trusted family - All doors, all times</p>
          </div>
          <div>
            <p className="font-semibold">Limited Access</p>
            <p>Staff & guests - Specific doors, time restricted</p>
          </div>
          <div>
            <p className="font-semibold">Temporary Access</p>
            <p>Visitors & contractors - Single use, expiring QR code</p>
          </div>
          <div>
            <p className="font-semibold">Schedule-Based</p>
            <p>Part-time staff - Access during working hours only</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeesPage;
