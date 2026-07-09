import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const LoginPage = () => {
  const [form, setForm] = useState({ email: 'admin@secureaccess.com', password: 'admin123', role: 'admin' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password, form.role);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_#fffdfa,_#f8efe8)] p-4">
      <div className="w-full max-w-5xl overflow-hidden rounded-[32px] bg-white shadow-2xl lg:flex">
        <div className="hidden flex-1 bg-[#a0522d] p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/70">AI Powered Secure Access</p>
            <h1 className="mt-4 text-4xl font-semibold">Smart Secure Access Management System</h1>
            <p className="mt-4 max-w-md text-sm text-white/80">Premium access control for fingerprint, RFID, QR authentication, visitor approvals, and real-time alerts powered by MongoDB and IoT.</p>
          </div>
          <div className="rounded-3xl border border-white/20 bg-white/10 p-5 text-sm">
            <p className="font-semibold">Enterprise ready modules</p>
            <p className="mt-2 text-white/80">Admin dashboard, role-based access, attendance automation, AI alerting, device monitoring, and reporting.</p>
          </div>
        </div>
        <div className="flex-1 p-8 md:p-10">
          <h2 className="text-3xl font-semibold text-slate-800">Secure Sign In</h2>
          <p className="mt-2 text-sm text-slate-500">Choose your role and authenticate securely.</p>
          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <option value="admin">Admin</option>
              <option value="security">Security</option>
              <option value="employee">Employee</option>
              <option value="visitor">Visitor</option>
            </select>
            <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" />
            <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" />
            {error ? <p className="text-sm text-red-500">{error}</p> : null}
            <button className="w-full rounded-2xl bg-[#c19a6b] px-4 py-3 font-semibold text-white transition hover:bg-[#a0522d]">Sign In</button>
          </form>
          <div className="mt-6 flex items-center justify-between text-sm">
            <a className="text-[#a0522d]" href="/forgot-password">Forgot Password?</a>
            <span className="text-slate-500">Demo admin: admin@secureaccess.com / admin123</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
