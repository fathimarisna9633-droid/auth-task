import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '', fullName: '' });
  const [touched, setTouched] = useState({});
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const errors = {
    username: !form.username.trim()
      ? 'Username is required.'
      : form.username.trim().length < 3 || form.username.trim().length > 20
        ? 'Username must be 3–20 characters.'
        : '',
    email: !form.email.trim()
      ? 'Email is required.'
      : !emailPattern.test(form.email)
        ? 'Enter a valid email address.'
        : '',
    password: !form.password
      ? 'Password is required.'
      : form.password.length < 6
        ? 'Password must be at least 6 characters.'
        : '',
    fullName: !form.fullName.trim()
      ? 'Full name is required.'
      : form.fullName.trim().length < 2
        ? 'Full name must be at least 2 characters.'
        : '',
  };

  function inputClass(field) {
    const base = 'mt-1 w-full rounded-lg border px-3 py-2.5 outline-none transition focus:ring-2 focus:ring-indigo-200';
    if (!form[field]) return `${base} border-slate-300`;
    return `${base} ${errors[field] ? 'border-red-500' : 'border-green-500'}`;
  }

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setTouched({ username: true, email: true, password: true, fullName: true });
    setError('');
    if (Object.values(errors).some(Boolean)) return;

    setIsSubmitting(true);
    try {
      await register(form);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response ? 'Could not connect to the server. Is JSON Server running?' : err.message || 'Registration failed.');
    } finally {
      setIsSubmitting(false);
    }
  }

  const fields = [
    { name: 'fullName', label: 'Full name', placeholder: 'Your full name', type: 'text' },
    { name: 'username', label: 'Username', placeholder: 'Choose a username', type: 'text' },
    { name: 'email', label: 'Email', placeholder: 'you@example.com', type: 'email' },
    { name: 'password', label: 'Password', placeholder: 'At least 6 characters', type: 'password' },
  ];

  return (
    <section className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg sm:p-8">
      <h1 className="text-3xl font-bold text-slate-900">Create account</h1>
      <p className="mt-2 text-slate-600">Enter your details to get started.</p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="text-sm font-medium text-slate-700">{field.label}</label>
            <input id={field.name} name={field.name} type={field.type} value={form[field.name]} onChange={updateField} onBlur={() => setTouched({ ...touched, [field.name]: true })} className={inputClass(field.name)} placeholder={field.placeholder} />
            {touched[field.name] && errors[field.name] && <p className="mt-1 text-sm text-red-600">{errors[field.name]}</p>}
            {touched[field.name] && !errors[field.name] && form[field.name] && <p className="mt-1 text-sm text-green-600">Looks good.</p>}
          </div>
        ))}

        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button disabled={isSubmitting} className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
          {isSubmitting ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">Already have an account? <Link className="font-semibold text-indigo-600 hover:underline" to="/login">Log in</Link></p>
    </section>
  );
}
