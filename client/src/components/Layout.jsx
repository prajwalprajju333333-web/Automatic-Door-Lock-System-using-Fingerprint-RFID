import { NavLink, Outlet } from 'react-router-dom';
import { FiHome, FiUsers, FiShield, FiMonitor, FiFileText, FiSettings, FiLogOut, FiBell, FiTrendingUp, FiAlertTriangle, FiCheck } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: FiHome },
  { label: 'Live Status', to: '/live-dashboard', icon: FiCheck },
  { label: 'Employees', to: '/employees', icon: FiUsers },
  { label: 'Visitors', to: '/visitors', icon: FiShield },
  { label: 'Door Logs', to: '/door-logs', icon: FiMonitor },
  { label: 'Analytics', to: '/analytics', icon: FiTrendingUp },
  { label: 'Alerts', to: '/alerts', icon: FiAlertTriangle },
  { label: 'Emergency', to: '/emergency', icon: FiBell },
  { label: 'Reports', to: '/reports', icon: FiFileText },
  { label: 'Settings', to: '/settings', icon: FiSettings }
];

const Layout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#f8efe8] text-slate-800">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full lg:w-72 bg-[#a0522d] text-white p-6 shadow-2xl overflow-y-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">Secure Access</h1>
            <p className="text-sm text-white/70">Smart Home Security</p>
          </div>
          <nav className="space-y-2">
            {navItems.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 transition text-sm ${isActive ? 'bg-[#c19a6b] text-white' : 'text-white/80 hover:bg-white/10'}`
                }
              >
                <Icon />
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-10 rounded-3xl border border-white/20 bg-white/10 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Current Role</p>
            <p className="mt-2 font-semibold capitalize text-sm">{user?.role || 'admin'}</p>
          </div>
        </aside>
        <main className="flex-1 p-4 md:p-8">
          <header className="mb-6 flex flex-wrap items-center justify-between rounded-[24px] bg-white/70 px-6 py-4 shadow-lg backdrop-blur">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#a0522d]">Smart Home Security</p>
              <h2 className="text-2xl font-semibold">Access Control Command Center</h2>
            </div>
            <div className="flex items-center gap-3 mt-3 md:mt-0">
              <button className="rounded-full bg-[#c19a6b] p-3 text-white">
                <FiBell />
              </button>
              <button onClick={logout} className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700">
                <FiLogOut />
                Logout
              </button>
            </div>
          </header>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
