import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { coursesApi } from '../api/coursesApi';
import { tasksApi } from '../api/tasksApi';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';
import { PriorityBadge, StatusBadge } from '../components/ui/Badges';
import ConfirmModal from '../components/ui/ConfirmModal';
import EditCourseModal from '../components/details/EditCourseModal';

// axiosClient turns a 404 response into this message
const NOT_FOUND_MESSAGE = 'Resource not found';

const noticeClass = (type) =>
  `rounded-xl px-4 py-3 text-sm font-medium ${
    type === 'success'
      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200'
      : 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300'
  }`;

function CourseDetailsContent({ id }) {
  const navigate = useNavigate();
  const { updateCourse, deleteCourse } = useApp();

  const [data, setData] = useState({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);
  const [editOpen, setEditOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState(null);

  // GET /courses/:id and GET /tasks?courseId=:id
  useEffect(() => {
    let cancelled = false;
    Promise.all([coursesApi.getById(id), tasksApi.getByCourseId(id)])
      .then(([course, tasks]) => {
        if (!cancelled) setData({ status: 'ready', course, tasks });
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
    const updated = await updateCourse(id, payload);
    setData((prev) => ({ ...prev, course: updated }));
    setNotice({ type: 'success', text: 'Course updated.' });
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteCourse(id);
      navigate('/courses', { replace: true });
    } catch (err) {
      setConfirmOpen(false);
      setDeleting(false);
      setNotice({ type: 'error', text: err.message });
    }
  };

  if (data.status === 'loading') return <LoadingState message="Loading course..." />;
  if (data.status === 'error') return <ErrorState message={data.message} onRetry={handleRetry} />;
  if (data.status === 'notfound') {
    return (
      <EmptyState
        title="Course not found"
        description="This course doesn't exist or has been deleted."
        action={
          <Link to="/courses" className="btn inline-block no-underline">
            Back to courses
          </Link>
        }
      />
    );
  }

  const { course, tasks } = data;
  const taskCount = tasks.length;
  const initials = (course.code || course.name || '?').slice(0, 2).toUpperCase();

  return (
    <div className="stack lg">
      <Link to="/courses" className="muted small font-semibold hover:underline">
        ← Back to courses
      </Link>

      {notice && (
        <p role="status" className={noticeClass(notice.type)}>
          {notice.text}
        </p>
      )}

      <section className="panel stack lg">
        <div className="row between wrap gap">
          <div className="row gap">
            <div className="course-avatar">{initials}</div>
            <div>
              <h2 className="text-xl font-bold">{course.name}</h2>
              <p className="teal">{course.code}</p>
            </div>
          </div>
          <div className="row gap wrap">
            <button className="btn ghost" onClick={() => setEditOpen(true)}>
              Edit course
            </button>
            <button
              className="rounded-xl border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
              onClick={() => setConfirmOpen(true)}
            >
              Delete course
            </button>
          </div>
        </div>

        <dl className="grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="muted small">Course code</dt>
            <dd className="font-semibold">{course.code}</dd>
          </div>
          <div>
            <dt className="muted small">Instructor</dt>
            <dd className="font-semibold">{course.instructor}</dd>
          </div>
          <div>
            <dt className="muted small">Tasks</dt>
            <dd className="font-semibold">{taskCount}</dd>
          </div>
        </dl>

        <div>
          <h3>Description</h3>
          <p className="mt-1 text-sm">{course.description || 'No description yet.'}</p>
        </div>
      </section>

      <section className="panel stack">
        <h3>Tasks in this course ({taskCount})</h3>
        {taskCount === 0 ? (
          <EmptyState
            title="No tasks for this course"
            description="Tasks you add to this course will show up here."
          />
        ) : (
          tasks.map((t) => (
            <Link key={t.id} to={`/tasks/${t.id}`} className="white-row">
              <div className="date-badge soft">{t.dueDate ? t.dueDate.slice(8, 10) : '–'}</div>
              <div className="grow">
                <div className="row-title">{t.title}</div>
                <div className="muted small">Due {t.dueDate || 'not set'}</div>
              </div>
              <PriorityBadge priority={t.priority} />
              <StatusBadge status={t.status} />
            </Link>
          ))
        )}
      </section>

      <EditCourseModal
        open={editOpen}
        course={course}
        onClose={() => setEditOpen(false)}
        onSubmit={handleEdit}
      />

      <ConfirmModal
        open={confirmOpen}
        title="Delete this course?"
        message={`"${course.name}" will be deleted${
          taskCount > 0 ? ` together with its ${taskCount} task${taskCount === 1 ? '' : 's'}` : ''
        }. This can't be undone.`}
        confirmLabel="Delete course"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}

export default function CourseDetails() {
  const { id } = useParams();
  // key resets all state if the id in the URL changes
  return <CourseDetailsContent key={id} id={id} />;
}
