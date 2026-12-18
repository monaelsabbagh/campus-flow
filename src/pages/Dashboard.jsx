import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ErrorState, LoadingState } from '../components/ui/States';
import { StatusBadge } from '../components/ui/Badges';

export function Dashboard() {
  const { courses, tasks, loading, error, refetch } = useApp();

  const stats = useMemo(() => {
    const byStatus = { 'To Do': 0, 'In Progress': 0, Completed: 0 };
    tasks.forEach((t) => {
      if (Object.hasOwn(byStatus, t.status)) byStatus[t.status] += 1;
    });
    const upcoming = [...tasks]
      .filter((t) => t.status !== 'Completed' && t.dueDate)
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
      .slice(0, 5);
    const recent = [...tasks]
      .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
      .slice(0, 5);
    return { byStatus, upcoming, recent };
  }, [tasks]);

  if (loading) return <LoadingState message="Loading dashboard..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <StatCard label="Courses" value={courses.length} />
        <StatCard label="Total Tasks" value={tasks.length} />
        <StatCard label="To Do" value={stats.byStatus['To Do']} />
        <StatCard label="In Progress" value={stats.byStatus['In Progress']} />
        <StatCard label="Completed" value={stats.byStatus.Completed} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Upcoming Deadlines</h2>
            <Link to="/tasks" className="text-xs text-indigo-600 hover:underline">View all</Link>
          </div>
          {stats.upcoming.length === 0 ? (
            <p className="text-sm text-slate-500">No upcoming deadlines.</p>
          ) : (
            <ul className="space-y-2">
              {stats.upcoming.map((task) => (
                <li key={task.id} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/60">
                  <Link to={`/tasks/${task.id}`} className="font-medium hover:underline">{task.title}</Link>
                  <span className="text-xs text-slate-500">{task.dueDate}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Recently Updated</h2>
            <Link to="/courses" className="text-xs text-indigo-600 hover:underline">Courses</Link>
          </div>
          {stats.recent.length === 0 ? (
            <p className="text-sm text-slate-500">No recent updates.</p>
          ) : (
            <ul className="space-y-2">
              {stats.recent.map((task) => (
                <li key={task.id} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/60">
                  <Link to={`/tasks/${task.id}`} className="font-medium hover:underline">{task.title}</Link>
                  <StatusBadge status={task.status} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-xl border bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}