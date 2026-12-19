import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckSquare,
  GraduationCap,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import { FeedbackBanner } from '../components/ui/FeedbackBanner';
import { CourseFormModal } from '../components/courses/CourseFormModal';

export default function CoursesList() {
  const {
    courses,
    tasks,
    loading,
    error,
    fetchAll,
    quickSearch,
    setQuickSearch,
    addCourse,
    updateCourse,
    deleteCourse,
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseToDelete, setCourseToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const taskStatsByCourse = useMemo(() => {
    const map = {};
    for (const task of tasks) {
      const key = String(task.courseId);
      if (!map[key]) {
        map[key] = { total: 0, completed: 0 };
      }
      map[key].total += 1;
      if (task.status === 'Completed') {
        map[key].completed += 1;
      }
    }
    return map;
  }, [tasks]);

  const summary = useMemo(() => {
    const totalCourses = courses.length;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.status === 'Completed').length;
    return { totalCourses, totalTasks, completedTasks };
  }, [courses, tasks]);

  const filteredCourses = useMemo(() => {
    const query = quickSearch.trim().toLowerCase();
    if (!query) return courses;
    return courses.filter(
      (c) =>
        (c.name || '').toLowerCase().includes(query) ||
        (c.code || '').toLowerCase().includes(query) ||
        (c.instructor || '').toLowerCase().includes(query)
    );
  }, [courses, quickSearch]);

  const openCreateModal = () => {
    setEditingCourse(null);
    setModalOpen(true);
  };

  const openEditModal = (course) => {
    setEditingCourse(course);
    setModalOpen(true);
  };

  const handleModalSubmit = async (payload) => {
    if (editingCourse) {
      await updateCourse(editingCourse.id, payload);
      setFeedback({ type: 'success', message: `Updated "${payload.name}".` });
    } else {
      await addCourse(payload);
      setFeedback({ type: 'success', message: `Added "${payload.name}".` });
    }
  };

  const handleConfirmDelete = async () => {
    if (!courseToDelete) return;
    setDeleting(true);
    try {
      await deleteCourse(courseToDelete.id);
      setFeedback({ type: 'success', message: `Deleted "${courseToDelete.name}".` });
      setCourseToDelete(null);
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err?.message || 'Failed to delete course.',
      });
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <LoadingState message="Loading courses..." />;
  if (error) return <ErrorState message={error} onRetry={fetchAll} />;

  const deleteTaskCount = courseToDelete
    ? taskStatsByCourse[String(courseToDelete.id)]?.total || 0
    : 0;

  return (
    <div className="stack lg">
      <div className="page-header">
        <div className="page-header-title-block">
          <h2 className="page-title">Courses Management</h2>
          <p className="muted small" style={{ margin: '4px 0 0' }}>
            Organize your enrolled courses, instructors, and linked coursework in one place.
          </p>
        </div>

        <div className="page-header-actions">
          <button
            type="button"
            className="btn dark-pill"
            onClick={openCreateModal}
          >
            <Plus size={16} style={{ marginRight: 6 }} />
            Add Course
          </button>
        </div>
      </div>

      <FeedbackBanner feedback={feedback} onDismiss={() => setFeedback(null)} />

      <div className="course-stats-row">
        <div className="mini-stat-card accent">
          <span className="mini-stat-label">Total Courses</span>
          <span className="mini-stat-value">{summary.totalCourses}</span>
        </div>
        <div className="mini-stat-card">
          <span className="mini-stat-label">Associated Tasks</span>
          <span className="mini-stat-value">{summary.totalTasks}</span>
        </div>
        <div className="mini-stat-card">
          <span className="mini-stat-label">Completed Tasks</span>
          <span className="mini-stat-value">{summary.completedTasks}</span>
        </div>
      </div>

      {quickSearch.trim() && (
        <div className="search-results-meta">
          <span className="muted small">
            Showing <strong>{filteredCourses.length}</strong> of{' '}
            <strong>{courses.length}</strong> courses
          </span>
          <button
            type="button"
            className="btn ghost btn-sm row gap"
            onClick={() => setQuickSearch('')}
          >
            <RotateCcw size={13} />
            Clear Search
          </button>
        </div>
      )}

      {filteredCourses.length === 0 ? (
        <section className="panel">
          <EmptyState
            title={courses.length === 0 ? 'No courses yet' : 'No matching courses found'}
            description={
              courses.length === 0
                ? 'Add your first course to start organizing lectures, instructors, and tasks.'
                : 'Try searching with a different course name, code, or instructor.'
            }
            action={
              courses.length === 0 ? (
                <button
                  type="button"
                  className="btn dark-pill"
                  onClick={openCreateModal}
                >
                  + Add Your First Course
                </button>
              ) : (
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setQuickSearch('')}
                >
                  Clear Search
                </button>
              )
            }
          />
        </section>
      ) : (
        <section className="courses-grid" aria-label="All courses">
          {filteredCourses.map((course) => {
            const cStats = taskStatsByCourse[String(course.id)] || {
              total: 0,
              completed: 0,
            };
            const progressPct = cStats.total
              ? Math.round((cStats.completed / cStats.total) * 100)
              : 0;

            return (
              <article key={course.id} className="course-card">
                <div className="course-card-top">
                  <div className="course-avatar">
                    {(course.code || course.name || 'C').slice(0, 2).toUpperCase()}
                  </div>

                  <div className="row" style={{ gap: 6 }}>
                    <button
                      type="button"
                      className="icon-action-btn"
                      title="Edit course"
                      aria-label={`Edit ${course.name}`}
                      onClick={() => openEditModal(course)}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-action-btn danger"
                      title="Delete course"
                      aria-label={`Delete ${course.name}`}
                      onClick={() => setCourseToDelete(course)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <div className="stack" style={{ gap: 6 }}>
                  <span className="course-code-pill">{course.code || 'COURSE'}</span>
                  <Link to={`/courses/${course.id}`} className="course-card-title">
                    {course.name}
                  </Link>
                  <div className="course-instructor">
                    <GraduationCap size={14} />
                    <span>{course.instructor || 'Instructor TBA'}</span>
                  </div>
                </div>

                <p className="course-card-desc">
                  {course.description || 'No description added yet.'}
                </p>

                <div className="course-progress-box">
                  <div className="row between small">
                    <span className="row" style={{ gap: 5, fontWeight: 600 }}>
                      <CheckSquare size={13} />
                      {cStats.total} {cStats.total === 1 ? 'task' : 'tasks'}
                    </span>
                    <span className="muted">
                      {cStats.total > 0 ? `${progressPct}% done` : 'No tasks'}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <Link to={`/courses/${course.id}`} className="course-details-link">
                  <span>View Course Details</span>
                  <ArrowRight size={15} />
                </Link>
              </article>
            );
          })}
        </section>
      )}

      <CourseFormModal
        open={modalOpen}
        initialCourse={editingCourse}
        onClose={() => {
          setModalOpen(false);
          setEditingCourse(null);
        }}
        onSubmit={handleModalSubmit}
      />

      <ConfirmModal
        open={Boolean(courseToDelete)}
        title="Delete Course"
        message={
          courseToDelete
            ? deleteTaskCount > 0
              ? `Are you sure you want to delete "${courseToDelete.name}"? This will also remove ${deleteTaskCount} associated ${deleteTaskCount === 1 ? 'task' : 'tasks'}.`
              : `Are you sure you want to delete "${courseToDelete.name}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Course"
        loading={deleting}
        onCancel={() => {
          if (!deleting) setCourseToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}