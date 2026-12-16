import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({});
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const emailError = !email.trim()
    ? 'Email is required.'
    : !emailPattern.test(email)
      ? 'Enter a valid email address.'
      : '';
  const passwordError = !password ? 'Password is required.' : '';

  function inputClass(hasError, value) {
    const base = 'mt-1 w-full rounded-lg border px-3 py-2.5 outline-none transition focus:ring-2 focus:ring-indigo-200';
    if (!value) return `${base} border-slate-300`;
    return `${base} ${hasError ? 'border-red-500' : 'border-green-500'}`;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setTouched({ email: true, password: true });
    setError('');
    if (emailError || passwordError) return;

    setIsSubmitting(true);
    try {
      await login({ email, password });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response ? 'Could not connect to the server. Is JSON Server running?' : err.message || 'Login failed.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg sm:p-8">
      <h1 className="text-3xl font-bold text-slate-900">Welcome back</h1>
      <p className="mt-2 text-slate-600">Log in to your account.</p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-slate-700">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} onBlur={() => setTouched({ ...touched, email: true })} className={inputClass(Boolean(emailError), email)} placeholder="you@example.com" />
          {touched.email && emailError && <p className="mt-1 text-sm text-red-600">{emailError}</p>}
          {touched.email && !emailError && email && <p className="mt-1 text-sm text-green-600">Email looks good.</p>}
        </div>

        <div>
          <label htmlFor="password" className="text-sm font-medium text-slate-700">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} onBlur={() => setTouched({ ...touched, password: true })} className={inputClass(Boolean(passwordError), password)} placeholder="Enter your password" />
          {touched.password && passwordError && <p className="mt-1 text-sm text-red-600">{passwordError}</p>}
          {touched.password && !passwordError && <p className="mt-1 text-sm text-green-600">Password entered.</p>}
        </div>

        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button disabled={isSubmitting} className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
          {isSubmitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">Don't have an account? <Link className="font-semibold text-indigo-600 hover:underline" to="/register">Register</Link></p>
      <p className="mt-5 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">Demo login: john@example.com / password123</p>
    </section>
  );
}
