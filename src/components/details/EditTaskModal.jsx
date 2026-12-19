import { useEffect, useRef, useState } from 'react';
import { ModalShell } from './ModalShell';
import { FormField } from './FormField';
import { PRIORITIES, STATUSES, fieldClass } from './formConfig';

function validate(values) {
  const errors = {};
  if (values.title.trim().length < 3) errors.title = 'Title must be at least 3 characters.';
  if (!values.courseId) errors.courseId = 'Choose a course for this task.';
  if (!values.dueDate) errors.dueDate = 'Pick a due date.';
  return errors;
}

function ModalBody({ task, courses, onClose, onSubmit }) {
  const titleRef = useRef(null);
  const [values, setValues] = useState({
    title: task.title || '',
    description: task.description || '',
    courseId: task.courseId != null ? String(task.courseId) : '',
    dueDate: task.dueDate || '',
    priority: task.priority || 'Medium',
    status: task.status || 'To Do',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // useRef: focus the title input as soon as the modal opens
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await onSubmit({
        title: values.title.trim(),
        description: values.description.trim(),
        courseId: values.courseId,
        dueDate: values.dueDate,
        priority: values.priority,
        status: values.status,
      });
      onClose();
    } catch (err) {
      setSubmitError(err.message || 'Could not save the task. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <ModalShell titleId="edit-task-title" title="Edit task" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <FormField label="Title" htmlFor="task-title" error={errors.title}>
          <input
            id="task-title"
            ref={titleRef}
            name="title"
            value={values.title}
            onChange={handleChange}
            className={fieldClass}
            disabled={submitting}
          />
        </FormField>

        <FormField label="Description" htmlFor="task-description">
          <textarea
            id="task-description"
            name="description"
            rows={3}
            value={values.description}
            onChange={handleChange}
            className={`${fieldClass} h-auto py-2`}
            disabled={submitting}
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Course" htmlFor="task-course" error={errors.courseId}>
            <select
              id="task-course"
              name="courseId"
              value={values.courseId}
              onChange={handleChange}
              className={fieldClass}
              disabled={submitting}
            >
              <option value="">Select a course</option>
              {courses.map((c) => (
                <option key={c.id} value={String(c.id)}>
                  {c.code} · {c.name}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Due date" htmlFor="task-due" error={errors.dueDate}>
            <input
              id="task-due"
              type="date"
              name="dueDate"
              value={values.dueDate}
              onChange={handleChange}
              className={fieldClass}
              disabled={submitting}
            />
          </FormField>

          <FormField label="Priority" htmlFor="task-priority">
            <select
              id="task-priority"
              name="priority"
              value={values.priority}
              onChange={handleChange}
              className={fieldClass}
              disabled={submitting}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Status" htmlFor="task-status">
            <select
              id="task-status"
              name="status"
              value={values.status}
              onChange={handleChange}
              className={fieldClass}
              disabled={submitting}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        {submitError && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/30 dark:text-red-300"
          >
            {submitError}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <button type="button" className="btn ghost" onClick={onClose} disabled={submitting}>
            Cancel
          </button>
          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function EditTaskModal({ open, task, courses = [], onClose, onSubmit }) {
  if (!open || !task) return null;
  return (
    <ModalBody key={task.id} task={task} courses={courses} onClose={onClose} onSubmit={onSubmit} />
  );
}

export default EditTaskModal;
