import { useState } from 'react';
import axios from 'axios';
import { FiCode } from 'react-icons/fi';

const visitors = [
  { name: 'Daniel Green', phone: '+1-555-0123', purpose: 'Grocery Delivery', status: 'Approved', qr: 'Active', expiresAt: '2026-07-09 17:00' },
  { name: 'Nina Jones', phone: '+1-555-0456', purpose: 'Plumbing Maintenance', status: 'Pending', qr: 'Expiring Soon', expiresAt: '2026-07-09 15:30' },
  { name: 'Mina Shah', phone: '+1-555-0789', purpose: 'House Cleaning Service', status: 'Approved', qr: 'Active', expiresAt: '2026-07-10 18:00' }
];

const VisitorsPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', purpose: '' });

  const handleAddVisitor = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/visitors', form);
      setForm({ name: '', phone: '', purpose: '' });
      setShowForm(false);
      alert('Visitor registered successfully');
    } catch (error) {
      alert('Failed to register visitor');
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold">Visitor Management</h2>
          <p className="text-sm text-slate-500">Register guests, approve access, generate temporary QR codes with automatic expiry</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="rounded-full bg-[#c19a6b] px-4 py-2 font-semibold text-white">
          + Register Visitor
        </button>
      </div>

      {showForm && (
        <div className="rounded-[20px] bg-white p-6 shadow-lg">
          <h3 className="mb-4 text-lg font-semibold">Register New Visitor</h3>
          <form onSubmit={handleAddVisitor} className="space-y-3">
            <input
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <textarea
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3"
              placeholder="Purpose of Visit"
              value={form.purpose}
              onChange={(e) => setForm({ ...form, purpose: e.target.value })}
            />
            <div className="flex gap-2">
              <button type="submit" className="flex-1 rounded-full bg-[#c19a6b] px-4 py-2 font-semibold text-white">
                Register
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="flex-1 rounded-full border border-slate-200 px-4 py-2 font-semibold">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-4">
        {visitors.map((visitor) => (
          <div key={visitor.name} className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-lg">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Name</p>
                <p className="mt-1 font-semibold">{visitor.name}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Phone</p>
                <p className="mt-1 text-sm">{visitor.phone}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Purpose</p>
                <p className="mt-1 text-sm">{visitor.purpose}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Status</p>
                <span className={`mt-1 inline-block rounded-full px-3 py-1 text-sm font-semibold ${visitor.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {visitor.status}
                </span>
              </div>
              <div className="flex items-end justify-between md:justify-start gap-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">QR Code</p>
                  <p className="mt-1 text-sm font-semibold flex items-center gap-1">
                    <FiCode className="text-[#c19a6b]" /> {visitor.qr}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Expires: {visitor.expiresAt}</p>
                </div>
                {visitor.status === 'Pending' && (
                  <button className="rounded-full bg-[#c19a6b] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a0522d]">
                    Approve
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VisitorsPage;
