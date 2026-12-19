import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { TASK_PRIORITIES, TASK_STATUSES } from '../../utils/taskHelpers';

function buildInitialForm(initialTask, courses) {
  if (initialTask) {
    return {
      title: initialTask.title || '',
      description: initialTask.description || '',
      courseId: initialTask.courseId ? String(initialTask.courseId) : '',
      dueDate: initialTask.dueDate || '',
      priority: initialTask.priority || 'Medium',
      status: initialTask.status || 'To Do',
    };
  }
  return {
    title: '',
    description: '',
    courseId: courses[0]?.id ? String(courses[0].id) : '',
    dueDate: '',
    priority: 'Medium',
    status: 'To Do',
  };
}

function validateForm(form) {
  const errors = {};
  if (!form.title.trim()) {
    errors.title = 'Task title is required.';
  } else if (form.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters.';
  }
  if (!form.courseId) {
    errors.courseId = 'Please select a course.';
  }
  if (!form.dueDate) {
    errors.dueDate = 'Due date is required.';
  }
  return errors;
}

/**
 * Reusable Create / Edit Task modal rendered through React Portal.
 * Automatically focuses the Title input using useRef when opened.
 */
function TaskFormDialog({ initialTask, courses, onClose, onSubmit }) {
  const isEditing = Boolean(initialTask);
  const titleInputRef = useRef(null);

  const [form, setForm] = useState(() => buildInitialForm(initialTask, courses));
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Focus the title input once when the modal opens
  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  // Allow closing with Escape while not submitting
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !submitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, submitting]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        courseId: form.courseId,
        dueDate: form.dueDate,
        priority: form.priority,
        status: form.status,
      });
      onClose();
    } catch (err) {
      setSubmitError(err?.message || 'Could not save task. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const noCoursesAvailable = courses.length === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171219]/60 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !submitting) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-form-title"
    >
      <div className="w-full max-w-lg rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] shadow-xl">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="task-form-title" className="text-lg font-bold tracking-tight">
              {isEditing ? 'Edit Task' : 'New Task'}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {isEditing
                ? 'Update the details, schedule, or progress of this task.'
                : 'Add an assignment or study item to your course planner.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] transition-colors hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-[var(--plum)] disabled:opacity-50"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitError && (
          <div
            role="alert"
            className="mb-4 rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
          >
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="task-title" className="mb-1.5 block text-sm font-semibold">
              Task Title
            </label>
            <input
              ref={titleInputRef}
              id="task-title"
              type="text"
              value={form.title}
              onChange={handleChange('title')}
              placeholder="e.g., Complete Usability Report"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--plum)]"
            />
            {fieldErrors.title && (
              <p className="mt-1 text-xs font-medium text-rose-700 dark:text-rose-300">
                {fieldErrors.title}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="task-description" className="mb-1.5 block text-sm font-semibold">
              Description
            </label>
            <textarea
              id="task-description"
              rows={3}
              value={form.description}
              onChange={handleChange('description')}
              placeholder="Optional notes, deliverables, or submission details"
              className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--plum)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="task-course" className="mb-1.5 block text-sm font-semibold">
                Course
              </label>
              <select
                id="task-course"
                value={form.courseId}
                onChange={handleChange('courseId')}
                disabled={noCoursesAvailable}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--plum)] disabled:opacity-60"
              >
                <option value="">
                  {noCoursesAvailable ? 'No courses available' : 'Select a course'}
                </option>
                {courses.map((course) => (
                  <option key={course.id} value={String(course.id)}>
                    {course.code ? `${course.code} · ${course.name}` : course.name}
                  </option>
                ))}
              </select>
              {fieldErrors.courseId && (
                <p className="mt-1 text-xs font-medium text-rose-700 dark:text-rose-300">
                  {fieldErrors.courseId}
                </p>
              )}
              {noCoursesAvailable && !fieldErrors.courseId && (
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Add a course first before creating a task.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="task-due-date" className="mb-1.5 block text-sm font-semibold">
                Due Date
              </label>
              <input
                id="task-due-date"
                type="date"
                value={form.dueDate}
                onChange={handleChange('dueDate')}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm tabular-nums text-[var(--text)] outline-none transition-colors focus:border-[var(--plum)]"
              />
              {fieldErrors.dueDate && (
                <p className="mt-1 text-xs font-medium text-rose-700 dark:text-rose-300">
                  {fieldErrors.dueDate}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="task-priority" className="mb-1.5 block text-sm font-semibold">
                Priority
              </label>
              <select
                id="task-priority"
                value={form.priority}
                onChange={handleChange('priority')}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--plum)]"
              >
                {TASK_PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="task-status" className="mb-1.5 block text-sm font-semibold">
                Status
              </label>
              <select
                id="task-status"
                value={form.status}
                onChange={handleChange('status')}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--plum)]"
              >
                {TASK_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="btn ghost whitespace-nowrap disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || noCoursesAvailable}
              className="btn whitespace-nowrap disabled:opacity-50"
            >
              {submitting
                ? isEditing
                  ? 'Saving...'
                  : 'Adding...'
                : isEditing
                  ? 'Save Changes'
                  : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function TaskFormModal({ open, initialTask = null, courses = [], onClose, onSubmit }) {
  if (!open) return null;

  const portalTarget = document.getElementById('modal-root') || document.body;

  return createPortal(
    <TaskFormDialog
      key={initialTask?.id || 'new-task'}
      initialTask={initialTask}
      courses={courses}
      onClose={onClose}
      onSubmit={onSubmit}
    />,
    portalTarget
  );
}
