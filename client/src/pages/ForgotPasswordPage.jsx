const ForgotPasswordPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8efe8] p-4">
      <div className="w-full max-w-md rounded-[24px] bg-white p-8 shadow-xl">
        <h2 className="text-2xl font-semibold">Forgot Password</h2>
        <p className="mt-2 text-sm text-slate-500">Enter your email to receive a recovery link.</p>
        <input className="mt-6 w-full rounded-2xl border border-slate-200 bg-slate-50 p-3" placeholder="Email" />
        <button className="mt-4 w-full rounded-2xl bg-[#c19a6b] px-4 py-3 font-semibold text-white">Send Reset Link</button>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
