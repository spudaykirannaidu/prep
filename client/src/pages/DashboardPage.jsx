import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Calendar,
  Clock,
  LayoutGrid,
  TrendingDown,
  FileWarning,
  ArrowRight,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { useAuth } from '../context/AuthContext';

const TIMEFRAMES = ['Week', 'Month', 'Year', 'All time'];

function DonutRing({ value, label, color = '#065f46', size = 84, stroke = 8 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, value)) / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-extrabold text-slate-900 leading-none">{value}</span>
        {label && <span className="mt-0.5 text-[10px] font-medium text-slate-500">{label}</span>}
      </div>
    </div>
  );
}

const NEEDS_A_LOOK = [
  {
    icon: AlertTriangle,
    title: 'Weakest Subject: System Design',
    sub: 'Average score 54 across 3 attempts',
    count: '54%',
  },
  {
    icon: Clock,
    title: 'Incomplete / Draft Answers',
    sub: 'Saved drafts not yet submitted for AI grading',
    count: '2',
  },
  {
    icon: FileWarning,
    title: 'Unattempted Hard Questions',
    sub: 'High-frequency Google & Flipkart problems',
    count: '4',
  },
  {
    icon: TrendingDown,
    title: 'Low Scoring Attempts',
    sub: 'Scored under 50 on last evaluation',
    count: '1',
  },
];

const TOP_COMPANIES = [
  { rank: '#1', name: 'Amazon', badge: 'bg-amber-500', count: 18 },
  { rank: '#2', name: 'Google', badge: 'bg-blue-600', count: 14 },
  { rank: '#3', name: 'Microsoft', badge: 'bg-emerald-600', count: 11 },
  { rank: '#4', name: 'Flipkart', badge: 'bg-indigo-600', count: 9 },
];

const TOP_ROLES = [
  { rank: '#1', name: 'Backend Engineer (SDE-1)', count: 24 },
  { rank: '#2', name: 'Software Engineer (L3)', count: 18 },
  { rank: '#3', name: 'Data Analyst Intern', count: 12 },
  { rank: '#4', name: 'Associate Product Manager', count: 8 },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [timeframe, setTimeframe] = useState('All time');

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Header + Timeframe Filter */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-indigo-600 shadow-2xs">
              <LayoutGrid className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {user?.targetRole ? user.targetRole.split('—')[0].trim() : 'PLACEMENT HUB'}
              </p>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Dashboard</h1>
              <p className="text-xs text-slate-500">
                View all your preparation stats at a glance.
              </p>
            </div>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeframe(tf)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  timeframe === tf
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tf}
              </button>
            ))}
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100"
            >
              <Calendar className="h-3.5 w-3.5" />
              Custom
            </button>
          </div>
        </div>

        {/* Overall Readiness Summary Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex flex-col items-center justify-center md:pr-6 md:border-r md:border-slate-100">
              <DonutRing value={63} color="#065f46" size={92} stroke={9} />
              <span className="mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Overall Readiness
              </span>
            </div>

            <div className="flex-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Summary
              </p>
              <h2 className="mt-1 text-lg font-bold text-slate-900">
                Strongest DBMS at 78. Weakest System Design at 54.
              </h2>

              <div className="mt-5 grid grid-cols-3 gap-4 sm:grid-cols-6">
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">24</p>
                  <p className="text-[11px] text-slate-500">Attempted</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">21</p>
                  <p className="text-[11px] text-slate-500">AI Evaluated</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">6</p>
                  <p className="text-[11px] text-slate-500">Companies</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">12</p>
                  <p className="text-[11px] text-slate-500">DSA</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">5</p>
                  <p className="text-[11px] text-slate-500">System Design</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">7</p>
                  <p className="text-[11px] text-slate-500">Core CS</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Two-Column Breakdown Cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Answer Evaluations Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Answer Evaluations</h3>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                21 of 24
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-center">
              <DonutRing value={64} label="avg" color="#b45309" size={86} stroke={8} />
              <div className="flex-1 space-y-2.5 text-xs">
                <p className="text-slate-500">21 evaluated • 3 pending</p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-600" />
                    Strong ≥70
                  </span>
                  <span className="font-bold text-slate-900">38%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-amber-600" />
                    Moderate 40–69
                  </span>
                  <span className="font-bold text-slate-900">43%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-rose-600" />
                    Weak &lt;40
                  </span>
                  <span className="font-bold text-slate-900">10%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-slate-300" />
                    Pending
                  </span>
                  <span className="font-bold text-slate-900">9%</span>
                </div>
              </div>
            </div>
          </section>

          {/* Subject Mastery Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Subject Mastery</h3>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                7 subjects
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-center">
              <DonutRing value={71} label="avg" color="#059669" size={86} stroke={8} />
              <div className="flex-1 space-y-2.5 text-xs">
                <p className="text-slate-500">Across completed evaluations</p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-600" />
                    DBMS &amp; SQL ≥75
                  </span>
                  <span className="font-bold text-slate-900">78%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-amber-600" />
                    DSA &amp; Algorithms
                  </span>
                  <span className="font-bold text-slate-900">68%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-rose-600" />
                    System Design
                  </span>
                  <span className="font-bold text-slate-900">54%</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Three-Column Bottom Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Needs a look */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <h3 className="text-base font-bold text-slate-900">Needs a look</h3>
            <div className="mt-4 divide-y divide-slate-100">
              {NEEDS_A_LOOK.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div>
                        <p className="text-xs font-semibold text-slate-900">{item.title}</p>
                        <p className="text-[11px] text-slate-500">{item.sub}</p>
                      </div>
                    </div>
                    <span className="text-sm font-extrabold text-slate-900">{item.count}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Top companies */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Top companies</h3>
              <Link
                to="/companies"
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                View all
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="mt-4 divide-y divide-slate-100">
              {TOP_COMPANIES.map((c) => (
                <div key={c.name} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <span className="w-6 text-xs font-semibold text-slate-400">{c.rank}</span>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold text-white ${c.badge}`}
                    >
                      {c.name[0]}
                    </span>
                    <span className="text-xs font-semibold text-slate-900">{c.name}</span>
                  </div>
                  <span className="text-sm font-extrabold text-slate-900">{c.count}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Top roles */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <h3 className="text-base font-bold text-slate-900">Top roles</h3>
            <div className="mt-4 divide-y divide-slate-100">
              {TOP_ROLES.map((r) => (
                <div key={r.name} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <span className="w-6 text-xs font-semibold text-slate-400">{r.rank}</span>
                    <span className="text-xs font-semibold text-slate-900">{r.name}</span>
                  </div>
                  <span className="text-sm font-extrabold text-slate-900">{r.count}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
