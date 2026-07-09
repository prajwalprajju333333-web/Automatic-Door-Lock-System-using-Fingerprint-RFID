const SettingsPage = () => {
  return (
    <div className="rounded-[24px] bg-white p-6 shadow-lg">
      <h2 className="text-2xl font-semibold">Platform Settings</h2>
      <p className="mt-2 text-sm text-slate-500">Configure company profile, SMTP settings, door names, and security preferences.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 p-4">
          <p className="font-semibold">Company Profile</p>
          <p className="mt-2 text-sm text-slate-500">Secure Access Labs • Premium enterprise access control suite.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 p-4">
          <p className="font-semibold">SMTP & Email</p>
          <p className="mt-2 text-sm text-slate-500">Nodemailer integration for alerts and password reset events.</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
