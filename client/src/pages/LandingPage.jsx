import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  MessageSquareCheck,
  Search,
  Sparkles,
  Target,
  Briefcase,
  Award,
  Quote,
} from 'lucide-react';
import AppBar from '../components/layout/AppBar';
import Footer from '../components/layout/Footer';
import { api } from '../services/api';

const PLACEMENT_ROUNDS = [
  {
    step: '01',
    title: 'Online Assessment (OA)',
    duration: '60 – 90 mins',
    focus: 'DSA coding problems, CS fundamentals MCQs, and aptitude.',
    tip: 'Aim for optimal O(N log N) or O(N) solutions with edge-case handling.',
  },
  {
    step: '02',
    title: 'Technical Interview I & II',
    duration: '45 – 60 mins each',
    focus: 'Live problem-solving, core CS (DBMS, OS, CN, OOP), and project deep-dives.',
    tip: 'Think aloud, clarify constraints first, and justify data structure choices.',
  },
  {
    step: '03',
    title: 'System Design / Machine Coding',
    duration: '60 mins',
    focus: 'LLD, HLD, scalability, API design, database schema, and trade-offs.',
    tip: 'Start with functional & non-functional requirements before drawing components.',
  },
  {
    step: '04',
    title: 'Hiring Manager & HR',
    duration: '30 – 45 mins',
    focus: 'Leadership principles, STAR behavioral stories, and role alignment.',
    tip: 'Structure answers with Situation, Task, Action, and measurable Result.',
  },
];

const HOW_IT_WORKS = [
  {
    icon: Building2,
    step: 'Step 01',
    title: 'Choose Target Company & Subject',
    description:
      'Pick from curated company tracks with real placement round patterns, role expectations, and difficulty tags.',
  },
  {
    icon: Code2,
    step: 'Step 02',
    title: 'Submit Your Answer',
    description:
      'Write structured technical explanations, system designs, or behavioral responses in a focused practice workspace.',
  },
  {
    icon: MessageSquareCheck,
    step: 'Step 03',
    title: 'Get Rubric-Based AI Evaluation',
    description:
      'Our LLM grades your answer against reference solutions and weighted criteria—delivering scores, gaps, and next steps.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'The rubric breakdown showed me I was consistently skipping edge cases and trade-offs in System Design. My mock scores jumped from 62 to 89.',
    name: 'Aarav Mehta',
    role: 'Placed at Amazon • SDE-1',
  },
  {
    quote:
      'Having company-wise hiring rounds and AI feedback in one place made campus placement prep structured instead of overwhelming.',
    name: 'Priya Nair',
    role: 'Placed at Microsoft • Software Engineer',
  },
];

const FALLBACK_COMPANIES = [
  {
    id: 'google',
    name: 'Google',
    industry: 'Cloud & Search',
    description: 'Focuses heavily on algorithmic problem solving, optimal complexity, and scalable architecture.',
    hiringProcess: 'OA → 3 Technical DSA Rounds → Googleyness Round',
    rolesOffered: ['Software Engineer (L3)', 'SWE Intern'],
    avgPackageRange: '30 - 55 LPA',
    difficultyLevel: 'HARD',
    questionCount: 1,
  },
  {
    id: 'amazon',
    name: 'Amazon',
    industry: 'E-Commerce & Cloud',
    description: 'Evaluates DSA fundamentals, Low-Level Design, and Amazon Leadership Principles.',
    hiringProcess: 'OA + Work Style → 2 Technical Rounds → Bar Raiser',
    rolesOffered: ['SDE-1', 'SDE Intern'],
    avgPackageRange: '24 - 45 LPA',
    difficultyLevel: 'MEDIUM',
    questionCount: 1,
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    industry: 'Enterprise Software & AI',
    description: 'Balanced assessment across DSA, Core CS (OS/DBMS), and clean object-oriented design.',
    hiringProcess: 'Codility OA → 2 Technical Rounds → AA Round',
    rolesOffered: ['Software Engineer', 'SWE Intern'],
    avgPackageRange: '26 - 48 LPA',
    difficultyLevel: 'MEDIUM',
    questionCount: 1,
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    industry: 'E-Commerce',
    description: 'Known for practical machine coding rounds, high-throughput backend design, and problem solving.',
    hiringProcess: 'Online Coding → Machine Coding → Problem Solving & Design',
    rolesOffered: ['SDE-1', 'Backend Engineer'],
    avgPackageRange: '22 - 36 LPA',
    difficultyLevel: 'HARD',
    questionCount: 1,
  },
  {
    id: 'goldman-sachs',
    name: 'Goldman Sachs',
    industry: 'FinTech & Banking',
    description: 'Tests mathematical aptitude, data structures, concurrency, DBMS, and financial domain logic.',
    hiringProcess: 'Aptitude + Coding OA → 2-3 Technical Rounds → VP / HR',
    rolesOffered: ['Summer Analyst', 'Engineering Analyst'],
    avgPackageRange: '20 - 32 LPA',
    difficultyLevel: 'MEDIUM',
    questionCount: 1,
  },
  {
    id: 'tcs',
    name: 'TCS Digital / Prime',
    industry: 'IT Services & Consulting',
    description: 'Campus placement staple emphasizing programming fundamentals, SQL/DBMS, OOP, and communication.',
    hiringProcess: 'TCS NQT → Technical Interview → Managerial & HR',
    rolesOffered: ['Ninja', 'Digital', 'Prime'],
    avgPackageRange: '7 - 11.5 LPA',
    difficultyLevel: 'EASY',
    questionCount: 1,
  },
];

const FALLBACK_SUBJECTS = [
  { id: 'dsa', name: 'DSA', description: 'Arrays, Trees, Graphs, Dynamic Programming', questionCount: 1 },
  { id: 'sd', name: 'System Design', description: 'Scalability, Caching, Sharding, Microservices', questionCount: 1 },
  { id: 'dbms', name: 'DBMS', description: 'SQL, Normalization, Indexing, ACID Transactions', questionCount: 1 },
  { id: 'os', name: 'Operating Systems', description: 'Processes, Threads, Deadlocks, Virtual Memory', questionCount: 0 },
  { id: 'cn', name: 'Computer Networks', description: 'TCP/IP, HTTP/HTTPS, DNS, Load Balancers', questionCount: 0 },
  { id: 'oop', name: 'OOP', description: 'SOLID Principles, Design Patterns, Polymorphism', questionCount: 0 },
  { id: 'hr', name: 'Behavioral & HR', description: 'STAR Method, Leadership Principles, Culture Fit', questionCount: 0 },
];

const difficultyBadge = {
  EASY: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  MEDIUM: 'bg-amber-50 text-amber-700 border-amber-200',
  HARD: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function LandingPage() {
  const [overview, setOverview] = useState({
    stats: {
      totalCompanies: 6,
      totalQuestions: 3,
      totalSubjects: 7,
      avgRounds: 4,
    },
    featuredCompanies: FALLBACK_COMPANIES,
    subjects: FALLBACK_SUBJECTS,
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('ALL');

  useEffect(() => {
    let active = true;
    api
      .get('/landing/overview')
      .then((res) => {
        if (active && res.data) {
          setOverview(res.data);
        }
      })
      .catch(() => {
        // Keep fallback placement overview if API is temporarily unreachable
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredCompanies = useMemo(() => {
    return overview.featuredCompanies.filter((company) => {
      const matchesDifficulty =
        selectedDifficulty === 'ALL' || company.difficultyLevel === selectedDifficulty;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        company.name.toLowerCase().includes(q) ||
        company.industry.toLowerCase().includes(q) ||
        company.rolesOffered?.some((r) => r.toLowerCase().includes(q));
      return matchesDifficulty && matchesQuery;
    });
  }, [overview.featuredCompanies, searchQuery, selectedDifficulty]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <AppBar />

      <main className="flex-1">
        {/* Hero Section (TalentBridge-inspired Clean Editorial Layout) */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700">
                <Sparkles className="h-3.5 w-3.5" />
                AI-Powered Company-Wise Interview & Placement Platform
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Bridge Your Preparation to{' '}
                <span className="text-blue-600">Top Company Placements</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
                Prepare systematically by company, subject, and difficulty. Submit your answers
                and receive instant LLM evaluations scored against real hiring rubrics and reference
                solutions.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-600"
                >
                  Start Preparing Free
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href="#companies"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  Explore Company Tracks
                </a>
              </div>
            </div>

            {/* Placement Metrics Strip */}
            <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:grid-cols-4">
              <div className="text-center">
                <p className="text-3xl font-extrabold text-slate-900">
                  {overview.stats.totalCompanies}+
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                  Hiring Companies
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-extrabold text-slate-900">
                  {overview.stats.avgRounds} Stages
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                  Placement Blueprint
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-extrabold text-slate-900">
                  {overview.stats.totalSubjects}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                  Core CS Subjects
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-extrabold text-blue-600">0–100</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                  AI Rubric Scoring
                </p>
              </div>
            </div>

            {/* Target Recruiter Logo Strip */}
            <div className="mt-10 border-t border-slate-100 pt-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Curated Tracks For Leading Campus & Lateral Recruiters
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-bold tracking-tight text-slate-400">
                <span className="hover:text-slate-700 transition-colors">GOOGLE</span>
                <span className="hover:text-slate-700 transition-colors">AMAZON</span>
                <span className="hover:text-slate-700 transition-colors">MICROSOFT</span>
                <span className="hover:text-slate-700 transition-colors">FLIPKART</span>
                <span className="hover:text-slate-700 transition-colors">GOLDMAN SACHS</span>
                <span className="hover:text-slate-700 transition-colors">TCS PRIME</span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Filterable Company & Placement Board */}
        <section id="companies" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                  <Briefcase className="h-4 w-4" />
                  Company-Wise Placement Board
                </div>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Explore Target Hiring Companies
                </h2>
                <p className="mt-2 max-w-2xl text-slate-600">
                  Filter by difficulty or search by company and role to inspect hiring rounds,
                  compensation ranges, and curated interview questions.
                </p>
              </div>

              {/* Filter & Search Bar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search company or role..."
                    className="w-full rounded-full border border-slate-300 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none sm:w-64"
                  />
                </div>
                <div className="inline-flex rounded-full border border-slate-200 bg-white p-1">
                  {['ALL', 'EASY', 'MEDIUM', 'HARD'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setSelectedDifficulty(level)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        selectedDifficulty === level
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {level === 'ALL' ? 'All' : level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCompanies.map((company) => (
                <div
                  key={company.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{company.name}</h3>
                        <p className="text-xs font-medium text-slate-500">{company.industry}</p>
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          difficultyBadge[company.difficultyLevel] || difficultyBadge.MEDIUM
                        }`}
                      >
                        {company.difficultyLevel}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {company.description}
                    </p>

                    {company.hiringProcess && (
                      <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-700">
                        <span className="font-semibold text-blue-700">Hiring Rounds: </span>
                        {company.hiringProcess}
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {company.rolesOffered?.map((role) => (
                        <span
                          key={role}
                          className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <div>
                      <span className="text-slate-500">Package: </span>
                      <span className="font-semibold text-emerald-700">
                        {company.avgPackageRange || 'Competitive'}
                      </span>
                    </div>
                    <Link
                      to="/signup"
                      className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
                    >
                      Practice ({company.questionCount} Qs)
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {filteredCompanies.length === 0 && (
              <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                No companies match your current filter. Try clearing the search or difficulty
                filter.
              </div>
            )}

            {loading && (
              <p className="mt-4 text-center text-xs text-slate-400">
                Syncing live placement catalog...
              </p>
            )}
          </div>
        </section>

        {/* Placement Information Hub */}
        <section id="placement-info" className="border-b border-slate-200 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                <GraduationCap className="h-4 w-4" />
                Placement Information Hub
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                How Campus & Off-Campus Hiring Works
              </h2>
              <p className="mt-3 text-slate-600">
                Most tech companies evaluate candidates across a structured 4-stage funnel.
                Understanding what each stage tests helps you prepare with precision.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PLACEMENT_ROUNDS.map((round) => (
                <div
                  key={round.step}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-colors hover:border-blue-300"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                        Stage {round.step}
                      </span>
                      <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                        {round.duration}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900">{round.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{round.focus}</p>
                  </div>
                  <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-600">
                    <span className="font-semibold text-emerald-700">Pro Tip: </span>
                    {round.tip}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How PrepAI Works + Live AI Evaluation Preview */}
        <section id="how-it-works" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                <Target className="h-4 w-4" />
                How PrepAI Works
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Objective AI Grading Against Real Rubrics
              </h2>
              <p className="mt-3 text-slate-600">
                Stop guessing whether your answers meet the hiring bar. PrepAI evaluates every
                submission against curated reference solutions.
              </p>

              <div className="mt-8 space-y-6">
                {HOW_IT_WORKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                          {item.step}
                        </span>
                        <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Light Editorial Sample AI Evaluation Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60 sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      Sample AI Evaluation
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                      Design a URL Shortener (TinyURL)
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-extrabold text-emerald-600">86/100</span>
                    <div className="mt-0.5 inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      Strong
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-3.5 text-sm">
                  <div>
                    <div className="mb-1 flex justify-between text-xs text-slate-600">
                      <span>API & Data Model</span>
                      <span className="font-semibold text-slate-900">23 / 25</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[92%] rounded-full bg-blue-600" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs text-slate-600">
                      <span>Key Generation (Base62)</span>
                      <span className="font-semibold text-slate-900">22 / 25</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[88%] rounded-full bg-indigo-500" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs text-slate-600">
                      <span>Scalability & Caching</span>
                      <span className="font-semibold text-slate-900">24 / 30</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[80%] rounded-full bg-emerald-500" />
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-xs sm:grid-cols-2">
                  <div>
                    <p className="font-semibold text-emerald-700">Strengths</p>
                    <p className="mt-1 leading-relaxed text-slate-600">
                      Clear Base62 encoding explanation and Redis read-through cache strategy.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-amber-700">AI Suggestion</p>
                    <p className="mt-1 leading-relaxed text-slate-600">
                      Discuss 301 vs 302 redirect trade-offs for click analytics tracking.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subjects Coverage */}
        <section id="subjects" className="border-b border-slate-200 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                  <Layers className="h-4 w-4" />
                  Subject Coverage
                </div>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Categorized by Subject & Difficulty
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700">
                  Easy
                </span>
                <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-amber-700">
                  Medium
                </span>
                <span className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-rose-700">
                  Hard
                </span>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {overview.subjects.map((subject) => (
                <div
                  key={subject.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 transition-colors hover:border-blue-300 hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Cpu className="h-4 w-4 text-blue-600" />
                      <h3 className="font-bold text-slate-900">{subject.name}</h3>
                    </div>
                    <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                      {subject.questionCount} Qs
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {subject.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Testimonials Strip */}
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
                >
                  <Quote className="h-5 w-5 text-blue-600" />
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">"{t.quote}"</p>
                  <div className="mt-4 text-xs">
                    <span className="font-bold text-slate-900">{t.name}</span>
                    <span className="text-slate-500"> — {t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-slate-50 py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-slate-200 bg-slate-900 p-8 text-white shadow-xl sm:p-12">
              <Award className="mx-auto h-10 w-10 text-blue-400" />
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Ready to Start Your Placement Prep?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
                Create your free PrepAI account to practice company-wise questions, receive
                AI-generated scores and suggestions, and track your readiness.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  Create Free Account
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-7 py-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-700"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
