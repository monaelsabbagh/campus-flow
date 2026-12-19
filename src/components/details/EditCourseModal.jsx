import { useEffect, useRef, useState } from 'react';
import { ModalShell } from './ModalShell';
import { FormField } from './FormField';
import { fieldClass } from './formConfig';

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 3) errors.name = 'Course name must be at least 3 characters.';
  if (!values.code.trim()) errors.code = 'Enter the course code.';
  if (!values.instructor.trim()) errors.instructor = 'Enter the instructor name.';
  return errors;
}

function ModalBody({ course, onClose, onSubmit }) {
  const nameRef = useRef(null);
  const [values, setValues] = useState({
    name: course.name || '',
    code: course.code || '',
    instructor: course.instructor || '',
    description: course.description || '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // useRef: focus the first input as soon as the modal opens
  useEffect(() => {
    nameRef.current?.focus();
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
        name: values.name.trim(),
        code: values.code.trim(),
        instructor: values.instructor.trim(),
        description: values.description.trim(),
      });
      onClose();
    } catch (err) {
      setSubmitError(err.message || 'Could not save the course. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <ModalShell titleId="edit-course-title" title="Edit course" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <FormField label="Course name" htmlFor="course-name" error={errors.name}>
          <input
            id="course-name"
            ref={nameRef}
            name="name"
            value={values.name}
            onChange={handleChange}
            className={fieldClass}
            disabled={submitting}
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Course code" htmlFor="course-code" error={errors.code}>
            <input
              id="course-code"
              name="code"
              value={values.code}
              onChange={handleChange}
              className={fieldClass}
              disabled={submitting}
            />
          </FormField>
          <FormField label="Instructor" htmlFor="course-instructor" error={errors.instructor}>
            <input
              id="course-instructor"
              name="instructor"
              value={values.instructor}
              onChange={handleChange}
              className={fieldClass}
              disabled={submitting}
            />
          </FormField>
        </div>

        <FormField label="Description" htmlFor="course-description">
          <textarea
            id="course-description"
            name="description"
            rows={4}
            value={values.description}
            onChange={handleChange}
            className={`${fieldClass} h-auto py-2`}
            disabled={submitting}
          />
        </FormField>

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

export function EditCourseModal({ open, course, onClose, onSubmit }) {
  if (!open || !course) return null;
  return <ModalBody key={course.id} course={course} onClose={onClose} onSubmit={onSubmit} />;
}

export default EditCourseModal;
