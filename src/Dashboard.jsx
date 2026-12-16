import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    setIsLoggingOut(true);
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <section className="mx-auto max-w-2xl overflow-hidden rounded-2xl bg-white shadow-lg">
      <div className="bg-indigo-600 px-6 py-8 text-white sm:px-8">
        <p className="text-sm font-medium text-indigo-100">Your account</p>
        <h1 className="mt-1 text-3xl font-bold">Welcome, {user.fullName}!</h1>
        <p className="mt-2 text-indigo-100">You are logged in successfully.</p>
      </div>

      <div className="p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-slate-900">Profile details</h2>
        <dl className="mt-5 divide-y divide-slate-100">
          <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between">
            <dt className="text-sm text-slate-500">Full name</dt>
            <dd className="font-medium text-slate-900">{user.fullName}</dd>
          </div>
          <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between">
            <dt className="text-sm text-slate-500">Username</dt>
            <dd className="font-medium text-slate-900">@{user.username}</dd>
          </div>
          <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between">
            <dt className="text-sm text-slate-500">Email</dt>
            <dd className="break-all font-medium text-slate-900">{user.email}</dd>
          </div>
          <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between">
            <dt className="text-sm text-slate-500">Member since</dt>
            <dd className="font-medium text-slate-900">{new Date(user.createdAt).toLocaleDateString()}</dd>
          </div>
        </dl>

        <button onClick={handleLogout} disabled={isLoggingOut} className="mt-6 w-full rounded-lg border border-red-200 px-4 py-3 font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60">
          {isLoggingOut ? 'Logging out...' : 'Log out'}
        </button>
      </div>
    </section>
  );
}
