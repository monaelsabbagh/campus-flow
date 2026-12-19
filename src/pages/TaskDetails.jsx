import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { tasksApi } from '../api/tasksApi';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';
import { PriorityBadge, StatusBadge } from '../components/ui/Badges';
import ConfirmModal from '../components/ui/ConfirmModal';
import EditTaskModal from '../components/details/EditTaskModal';
import { STATUSES } from '../components/details/formConfig';

// axiosClient turns a 404 response into this message
const NOT_FOUND_MESSAGE = 'Resource not found';

const noticeClass = (type) =>
  `rounded-xl px-4 py-3 text-sm font-medium ${
    type === 'success'
      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200'
      : 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300'
  }`;

function Detail({ label, children }) {
  return (
    <div>
      <dt className="muted small">{label}</dt>
      <dd className="mt-1 font-semibold">{children}</dd>
    </div>
  );
}

function formatDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString();
}

function TaskDetailsContent({ id }) {
  const navigate = useNavigate();
  const { courses, loading: appLoading, updateTask, deleteTask } = useApp();

  const [data, setData] = useState({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);
  const [editOpen, setEditOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [statusBusy, setStatusBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const [today] = useState(() => new Date().toISOString().slice(0, 10));

  // GET /tasks/:id
  useEffect(() => {
    let cancelled = false;
    tasksApi
      .getById(id)
      .then((task) => {
        if (!cancelled) setData({ status: 'ready', task });
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.message === NOT_FOUND_MESSAGE) setData({ status: 'notfound' });
        else setData({ status: 'error', message: err.message });
      });
    return () => {
      cancelled = true;
    };
  }, [id, reloadKey]);

  // Auto-hide the success / error message
  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(null), 3500);
    return () => clearTimeout(timer);
  }, [notice]);

  const handleRetry = () => {
    setData({ status: 'loading' });
    setReloadKey((k) => k + 1);
  };

  const handleEdit = async (payload) => {
    const updated = await updateTask(id, payload);
    setData((prev) => ({ ...prev, task: updated }));
    setNotice({ type: 'success', text: 'Task updated.' });
  };

  // PATCH /tasks/:id  (status only)
  const handleStatusChange = async (status) => {
    if (data.task.status === status) return;
    setStatusBusy(true);
    try {
      const updated = await updateTask(id, { status });
      setData((prev) => ({ ...prev, task: updated }));
      setNotice({ type: 'success', text: `Status changed to ${status}.` });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    } finally {
      setStatusBusy(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteTask(id);
      navigate('/tasks', { replace: true });
    } catch (err) {
      setConfirmOpen(false);
      setDeleting(false);
      setNotice({ type: 'error', text: err.message });
    }
  };

  if (data.status === 'loading' || appLoading) return <LoadingState message="Loading task..." />;
  if (data.status === 'error') return <ErrorState message={data.message} onRetry={handleRetry} />;
  if (data.status === 'notfound') {
    return (
      <EmptyState
        title="Task not found"
        description="This task doesn't exist or has been deleted."
        action={
          <Link to="/tasks" className="btn inline-block no-underline">
            Back to tasks
          </Link>
        }
      />
    );
  }

  const { task } = data;
  const course = courses.find((c) => String(c.id) === String(task.courseId));
  const overdue = task.dueDate && task.dueDate < today && task.status !== 'Completed';

  return (
    <div className="stack lg">
      <Link to="/tasks" className="muted small font-semibold hover:underline">
        ← Back to tasks
      </Link>

      {notice && (
        <p role="status" className={noticeClass(notice.type)}>
          {notice.text}
        </p>
      )}

      <section className="panel stack lg">
        <div className="row between wrap gap">
          <div>
            <h2 className="text-xl font-bold">{task.title}</h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <PriorityBadge priority={task.priority} />
              <StatusBadge status={task.status} />
              {overdue && (
                <span className="text-xs font-semibold text-red-600 dark:text-red-400">Overdue</span>
              )}
            </div>
          </div>
          <div className="row gap wrap">
            <button className="btn ghost" onClick={() => setEditOpen(true)}>
              Edit task
            </button>
            <button
              className="rounded-xl border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
              onClick={() => setConfirmOpen(true)}
            >
              Delete task
            </button>
          </div>
        </div>

        <div>
          <h3>Description</h3>
          <p className="mt-1 text-sm">{task.description || 'No description yet.'}</p>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <Detail label="Course">
            {course ? (
              <Link to={`/courses/${course.id}`} className="hover:underline">
                {course.code} · {course.name}
              </Link>
            ) : (
              'Unknown course'
            )}
          </Detail>
          <Detail label="Due date">{task.dueDate || 'Not set'}</Detail>
          <Detail label="Priority">{task.priority}</Detail>
          <Detail label="Last updated">{formatDateTime(task.updatedAt)}</Detail>
        </dl>
      </section>

      <section className="panel stack">
        <h3>Change status</h3>
        <div role="group" aria-label="Change status" className="flex flex-wrap gap-2">
          {STATUSES.map((s) => {
            const active = task.status === s;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={active}
                disabled={statusBusy}
                onClick={() => handleStatusChange(s)}
                className={`rounded-full border px-4 py-1.5 text-sm font-semibold disabled:opacity-60 ${
                  active
                    ? 'border-transparent bg-[var(--primary)] text-white'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--panel)]'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </section>

      <EditTaskModal
        open={editOpen}
        task={task}
        courses={courses}
        onClose={() => setEditOpen(false)}
        onSubmit={handleEdit}
      />

      <ConfirmModal
        open={confirmOpen}
        title="Delete this task?"
        message={`"${task.title}" will be deleted. This can't be undone.`}
        confirmLabel="Delete task"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}

export default function TaskDetails() {
  const { id } = useParams();
  // key resets all state if the id in the URL changes
  return <TaskDetailsContent key={id} id={id} />;
}
