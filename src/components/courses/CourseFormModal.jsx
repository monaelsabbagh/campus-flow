import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

function buildInitialValues(initialCourse) {
  if (initialCourse) {
    return {
      name: initialCourse.name || '',
      code: initialCourse.code || '',
      instructor: initialCourse.instructor || '',
      description: initialCourse.description || '',
    };
  }
  return {
    name: '',
    code: '',
    instructor: '',
    description: '',
  };
}

function CourseFormDialog({ initialCourse = null, onClose, onSubmit }) {
  const isEditing = Boolean(initialCourse);
  const nameInputRef = useRef(null);

  const [values, setValues] = useState(() => buildInitialValues(initialCourse));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !submitting) {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, submitting]);

  const validate = () => {
    const nextErrors = {};
    const name = values.name.trim();
    const code = values.code.trim();
    const instructor = values.instructor.trim();

    if (!name) {
      nextErrors.name = 'Course name is required.';
    } else if (name.length < 3) {
      nextErrors.name = 'Course name must be at least 3 characters.';
    }

    if (!code) {
      nextErrors.code = 'Course code is required.';
    } else if (code.length < 2) {
      nextErrors.code = 'Course code must be at least 2 characters.';
    }

    if (!instructor) {
      nextErrors.instructor = 'Instructor name is required.';
    } else if (instructor.length < 2) {
      nextErrors.instructor = 'Instructor name must be at least 2 characters.';
    }

    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const nextValue = e.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.name) {
        nameInputRef.current?.focus();
      }
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    const payload = {
      name: values.name.trim(),
      code: values.code.trim().toUpperCase(),
      instructor: values.instructor.trim(),
      description: values.description.trim(),
    };

    try {
      await onSubmit(payload);
      onClose?.();
    } catch (err) {
      setSubmitError(err?.message || 'Could not save course. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const modalRoot = document.getElementById('modal-root') || document.body;

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) {
          onClose?.();
        }
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h2 id="course-modal-title" className="modal-title">
              {isEditing ? 'Edit Course' : 'Add New Course'}
            </h2>
            <p className="muted small modal-subtitle">
              {isEditing
                ? 'Update the course details, code, instructor, or description.'
                : 'Add a university course to organize your coursework and tasks.'}
            </p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close modal"
            disabled={submitting}
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <form className="stack modal-form" onSubmit={handleSubmit} noValidate>
          {submitError && (
            <div className="feedback-banner error" role="alert">
              <span>{submitError}</span>
            </div>
          )}

          <div className="form-field">
            <label htmlFor="course-name">
              Course Name <span className="required-star">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="course-name"
              type="text"
              className={`form-control ${errors.name ? 'has-error' : ''}`}
              placeholder="e.g., Human-Computer Interaction"
              value={values.name}
              onChange={handleChange('name')}
              maxLength={100}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-grid-2">
            <div className="form-field">
              <label htmlFor="course-code">
                Course Code <span className="required-star">*</span>
              </label>
              <input
                id="course-code"
                type="text"
                className={`form-control ${errors.code ? 'has-error' : ''}`}
                placeholder="e.g., CS402"
                value={values.code}
                onChange={handleChange('code')}
                maxLength={20}
              />
              {errors.code && <span className="field-error">{errors.code}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="course-instructor">
                Instructor <span className="required-star">*</span>
              </label>
              <input
                id="course-instructor"
                type="text"
                className={`form-control ${errors.instructor ? 'has-error' : ''}`}
                placeholder="e.g., Dr. Nadia Hassan"
                value={values.instructor}
                onChange={handleChange('instructor')}
                maxLength={80}
              />
              {errors.instructor && (
                <span className="field-error">{errors.instructor}</span>
              )}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="course-description">Description</label>
            <textarea
              id="course-description"
              className="form-control form-textarea"
              placeholder="Brief overview of topics, goals, or syllabus highlights..."
              rows={2}
              value={values.description}
              onChange={handleChange('description')}
              maxLength={500}
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn ghost"
              disabled={submitting}
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn dark-pill" disabled={submitting}>
              {submitting ? 'Saving...' : isEditing ? 'Save Changes' : 'Add Course'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    modalRoot
  );
}

export function CourseFormModal({ open, initialCourse = null, ...props }) {
  if (!open) return null;
  const dialogKey = initialCourse ? `edit-${initialCourse.id}` : 'new-course';
  return <CourseFormDialog key={dialogKey} initialCourse={initialCourse} {...props} />;
}

export default CourseFormModal;
