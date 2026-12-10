import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const JOURNEY_OPTIONS = [
  " I'm currently studying",
  'Graduate Job Seeker ',
  'IT Professional',
  'Non-IT Professional',
];

export default function SignupPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [journey, setJourney] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const step1Done = Boolean(journey);
  const step2Done = Boolean(name.trim().length >= 2 && email.includes('@'));
  const step3Done = Boolean(password.length >= 8);
  const completedSteps = [step1Done, step2Done, step3Done].filter(Boolean).length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!journey) {
      setError('Please select where you are right now.');
      return;
    }
    if (name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
        journey,
      });
      navigate('/dashboard');
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Unable to create account. Please verify your details and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:grid lg:grid-cols-12">
      {/* Left Side Panel */}
      <aside className="flex flex-col justify-between border-b border-slate-200 bg-white px-6 py-8 sm:px-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:px-12 lg:py-12">
        <div>
          <div className="flex items-center justify-between">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Prep<span className="text-blue-600">AI</span>
              </span>
            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
          </div>

          <p className="mt-6 text-sm text-slate-600">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-blue-600 underline-offset-4 hover:underline"
            >
              Log in
            </Link>
          </p>

          <div className="mt-10">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Welcome
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Create your free Placement Preparation account and start your personalised
              placement journey.
            </p>
          </div>

          {/* Progress Tracker */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="uppercase tracking-wider text-slate-500">Setup Progress</span>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-blue-700">
                {completedSteps} of 3 done
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300"
                style={{ width: `${(completedSteps / 3) * 100}%` }}
              />
            </div>

            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${step1Done ? 'text-emerald-600' : 'text-slate-300'
                    }`}
                />
                <span className={step1Done ? 'font-medium text-slate-900' : 'text-slate-500'}>
                  1. Choose your current journey
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${step2Done ? 'text-emerald-600' : 'text-slate-300'
                    }`}
                />
                <span className={step2Done ? 'font-medium text-slate-900' : 'text-slate-500'}>
                  2. Enter your name & email
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${step3Done ? 'text-emerald-600' : 'text-slate-300'
                    }`}
                />
                <span className={step3Done ? 'font-medium text-slate-900' : 'text-slate-500'}>
                  3. Secure your account with a password
                </span>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-8 hidden text-xs text-slate-400 lg:block">
          Company-wise questions • Rubric-based AI evaluation • Progress analytics
        </p>
      </aside>

      {/* Right Side Form */}
      <main className="flex items-center justify-center px-4 py-10 sm:px-8 lg:col-span-7 lg:px-16">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {error}
              </div>
            )}

            {/* Section 1: Choose your journey */}
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  1
                </span>
                <h2 className="text-lg font-bold text-slate-900">Choose your journey</h2>
              </div>
              <p className="mt-1 text-sm text-slate-500">Tell us where you are right now.</p>

              <div className="mt-4">
                <label
                  htmlFor="journey"
                  className="block text-sm font-semibold text-slate-700"
                >
                  I am a <span className="text-rose-600">*</span>
                </label>
                <select
                  id="journey"
                  value={journey}
                  onChange={(e) => setJourney(e.target.value)}
                  required
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                >
                  <option value="">Select where you are right now</option>
                  {JOURNEY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Section 2: Set up your free account */}
            <div className="border-t border-slate-100 pt-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  2
                </span>
                <h2 className="text-lg font-bold text-slate-900">Set up your free account</h2>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                Get mock tests, company questions & personalised analytics.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Mehta"
                    required
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    1. Email <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    2. Password <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      required
                      minLength={8}
                      className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-3.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Creating your account...' : 'Create Free Account'}
              {!submitting && <ArrowUpRight className="h-4 w-4" />}
            </button>

            <p className="text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-blue-600 underline-offset-4 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}
