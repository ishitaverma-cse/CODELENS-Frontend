import {
  Code2,
  History,
  ShieldCheck,
  Activity,
  ArrowUpRight,
  Plus,
  ScanSearch,
  Clock3,
} from 'lucide-react';

import { Link } from 'react-router-dom';

const stats = [
  {
    title: 'Total Reviews',
    value: '0',
    description: 'Code reviews completed',
    icon: Code2,
  },
  {
    title: 'Issues Detected',
    value: '0',
    description: 'Across all reviews',
    icon: ScanSearch,
  },
  {
    title: 'Security Issues',
    value: '0',
    description: 'Potential vulnerabilities',
    icon: ShieldCheck,
  },
  {
    title: 'Code Quality',
    value: '--',
    description: 'Average review score',
    icon: Activity,
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen p-6 md:p-10">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
        <div>
          <p className="text-sm text-[#347C80] font-medium mb-2">
            DEVELOPER WORKSPACE
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#173B46]">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Your code quality overview, all in one place.
          </p>
        </div>

        <Link
          to="/review/new"
          className="inline-flex items-center justify-center gap-2 bg-[#173B46] text-white px-5 py-3 rounded-xl font-medium hover:bg-[#245563] transition-colors"
        >
          <Plus size={19} />
          New Review
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white rounded-2xl p-6 border border-[#E7E5DC]"
            >
              <div className="flex items-center justify-between mb-5">
                <p className="text-sm text-gray-500 font-medium">
                  {stat.title}
                </p>

                <div className="w-10 h-10 rounded-xl bg-[#EAF1EE] flex items-center justify-center">
                  <Icon size={20} className="text-[#347C80]" />
                </div>
              </div>

              <h2 className="text-3xl font-bold text-[#173B46]">
                {stat.value}
              </h2>

              <p className="text-xs text-gray-400 mt-2">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Main dashboard sections */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Recent reviews */}
        <section className="xl:col-span-2 bg-white rounded-2xl border border-[#E7E5DC] p-6 md:p-8">

          <div className="flex items-center justify-between mb-7">
            <div>
              <h2 className="text-xl font-bold text-[#173B46]">
                Recent Reviews
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Your latest code analysis activity.
              </p>
            </div>

            <Link
              to="/reviews"
              className="text-sm font-medium text-[#347C80] hover:text-[#173B46] inline-flex items-center gap-1"
            >
              View all
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="min-h-56 flex flex-col items-center justify-center text-center border border-dashed border-[#D8DDD8] rounded-xl p-8">
            <div className="w-14 h-14 rounded-2xl bg-[#EAF1EE] flex items-center justify-center mb-4">
              <History size={26} className="text-[#347C80]" />
            </div>

            <h3 className="font-semibold text-[#173B46]">
              No reviews yet
            </h3>

            <p className="text-sm text-gray-500 mt-2 max-w-sm">
              Your completed code reviews will appear here.
              Start your first review to explore your code quality.
            </p>

            <Link
              to="/review/new"
              className="mt-5 text-sm font-semibold text-[#347C80] hover:underline"
            >
              Start your first review →
            </Link>
          </div>
        </section>

        {/* Quick actions */}
        <section className="bg-[#173B46] text-white rounded-2xl p-6 md:p-8">

          <p className="text-xs uppercase tracking-widest text-[#E5A36B] font-semibold mb-3">
            Get started
          </p>

          <h2 className="text-2xl font-bold leading-snug">
            Write better code.
            <br />
            Build with confidence.
          </h2>

          <p className="text-sm text-gray-300 mt-3 leading-relaxed">
            Let CODELENS examine your code, uncover potential issues
            and provide actionable suggestions.
          </p>

          <Link
            to="/review/new"
            className="mt-7 flex items-center justify-between bg-[#E5A36B] text-[#101F29] px-5 py-4 rounded-xl font-semibold hover:bg-[#efb987] transition-colors"
          >
            Analyze your code
            <ArrowUpRight size={19} />
          </Link>

          <div className="border-t border-white/15 mt-8 pt-6 space-y-4">
            <div className="flex items-center gap-3">
              <Clock3 size={18} className="text-[#E5A36B]" />
              <span className="text-sm text-gray-300">
                Review history tracking
              </span>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck size={18} className="text-[#E5A36B]" />
              <span className="text-sm text-gray-300">
                Security-focused analysis
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Activity size={18} className="text-[#E5A36B]" />
              <span className="text-sm text-gray-300">
                Code quality insights
              </span>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
