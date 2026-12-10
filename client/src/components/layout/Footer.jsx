import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="text-base font-bold text-slate-900">
            Prep<span className="text-blue-600">AI</span>
          </span>
          <span className="text-xs text-slate-500">
            • AI-Powered Company-Wise Interview Preparation
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#placement-info" className="hover:text-slate-900">
            Placement Info
          </a>
          <a href="#companies" className="hover:text-slate-900">
            Companies
          </a>
          <a href="#how-it-works" className="hover:text-slate-900">
            How It Works
          </a>
          <Link to="/login" className="hover:text-slate-900">
            Sign In
          </Link>
          <Link to="/signup" className="hover:text-slate-900">
            Sign Up
          </Link>
        </div>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} PrepAI. Built for placement readiness.
        </p>
      </div>
    </footer>
  );
}
