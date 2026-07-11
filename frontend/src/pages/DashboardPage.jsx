import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  CheckCircle2,
  Clock,
  Play,
  ListChecks,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { taskApi } from '../api/taskApi';
import Loader from '../components/ui/Loader';
import ErrorBanner from '../components/ui/ErrorBanner';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await taskApi.getStats();
      setStats(response.data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard metrics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ErrorBanner message={error} onRetry={fetchStats} />
      </div>
    );
  }

  const { totalTasks = 0, pendingTasks = 0, inProgressTasks = 0, completedTasks = 0 } = stats || {};

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const inProgressRate = totalTasks > 0 ? Math.round((inProgressTasks / totalTasks) * 100) : 0;
  const pendingRate = totalTasks > 0 ? Math.round((pendingTasks / totalTasks) * 100) : 0;

  // Circular progress ring setup
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (completionRate / 100) * circumference;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-2xl font-semibold text-ink">Dashboard</h1>
        <p className="mt-1 text-sm text-ink-faint">Real-time statistics and summary of your tasks.</p>
      </div>

      {/* Grid of Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total Tasks */}
        <div className="group relative overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Total Tasks</p>
              <h3 className="mt-2 font-display text-3xl font-bold text-ink">{totalTasks}</h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
              <ListChecks size={22} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-brand font-medium">
            <span>Overall project scope</span>
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="group relative overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Pending</p>
              <h3 className="mt-2 font-display text-3xl font-bold text-ink">{pendingTasks}</h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning-soft text-warning transition-colors duration-300 group-hover:bg-warning group-hover:text-white">
              <Clock size={22} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-warning font-medium">
            <span>{pendingRate}% of total backlog</span>
          </div>
        </div>

        {/* In Progress Tasks */}
        <div className="group relative overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">In Progress</p>
              <h3 className="mt-2 font-display text-3xl font-bold text-ink">{inProgressTasks}</h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
              <Play size={20} className="fill-current ml-0.5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-indigo-600 font-medium">
            <span>{inProgressRate}% actively working</span>
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="group relative overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Completed</p>
              <h3 className="mt-2 font-display text-3xl font-bold text-ink">{completedTasks}</h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success-soft text-success transition-colors duration-300 group-hover:bg-success group-hover:text-white">
              <CheckCircle2 size={22} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-success font-medium">
            <span>{completionRate}% success rate</span>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-5">
        {/* Productivity Circle Chart */}
        <div className="flex flex-col items-center justify-center rounded-xl border border-line bg-surface p-6 shadow-card md:col-span-2">
          <h4 className="mb-6 self-start font-display text-base font-semibold text-ink">Overall Progress</h4>
          
          <div className="relative flex items-center justify-center">
            {/* Background circle and progress ring */}
            <svg className="h-36 w-36 transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="stroke-line"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="stroke-brand transition-all duration-1000 ease-out"
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-display text-3xl font-bold text-ink">{completionRate}%</span>
              <span className="text-xs font-medium text-ink-faint uppercase tracking-wider">Completed</span>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-center text-sm text-ink-soft">
            <TrendingUp size={16} className="text-success" />
            <span>
              {completedTasks} of {totalTasks} tasks completed
            </span>
          </div>
        </div>

        {/* Detailed breakdown and Action */}
        <div className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 shadow-card md:col-span-3">
          <div>
            <h4 className="mb-5 font-display text-base font-semibold text-ink">Task Breakdown</h4>
            
            {/* Progress Bars */}
            <div className="space-y-4">
              {/* Completed */}
              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-ink-soft">Completed</span>
                  <span className="font-semibold text-ink">{completedTasks} ({completionRate}%)</span>
                </div>
                <div className="h-2 w-full rounded-full bg-line overflow-hidden">
                  <div
                    className="h-full rounded-full bg-success transition-all duration-1000"
                    style={{ width: `${completionRate}%` }}
                  />
                </div>
              </div>

              {/* In Progress */}
              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-ink-soft">In Progress</span>
                  <span className="font-semibold text-ink">{inProgressTasks} ({inProgressRate}%)</span>
                </div>
                <div className="h-2 w-full rounded-full bg-line overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-500 transition-all duration-1000"
                    style={{ width: `${inProgressRate}%` }}
                  />
                </div>
              </div>

              {/* Pending */}
              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-ink-soft">Pending</span>
                  <span className="font-semibold text-ink">{pendingTasks} ({pendingRate}%)</span>
                </div>
                <div className="h-2 w-full rounded-full bg-line overflow-hidden">
                  <div
                    className="h-full rounded-full bg-warning transition-all duration-1000"
                    style={{ width: `${pendingRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-5 flex items-center justify-between">
            <span className="text-xs text-ink-faint">Need to make updates?</span>
            <Link
              to="/"
              className="flex items-center gap-1.5 rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white"
            >
              Manage Tasks
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
