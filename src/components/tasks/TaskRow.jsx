import { Link } from 'react-router-dom';
import { ArrowUpRight, Pencil, Trash2 } from 'lucide-react';
import {
  TASK_STATUSES,
  formatDueDate,
  getDueDayNumber,
  isTaskOverdue,
} from '../../utils/taskHelpers';

const PRIORITY_TEXT_CLASS = {
  High: 'text-rose-700 dark:text-rose-300',
  Medium: 'text-amber-700 dark:text-amber-300',
  Low: 'text-teal-700 dark:text-teal-300',
};

/**
 * Single task row card matching Campus Flow's plum/lavender design system.
 * Uses clean inline metadata (no pill clutter) and quick PATCH status updates.
 */
export default function TaskRow({
  task,
  course,
  isUpdating,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  const overdue = isTaskOverdue(task);
  const completed = task.status === 'Completed';
  const dayNumber = getDueDayNumber(task.dueDate);

  return (
    <article className="flex flex-col gap-4 rounded-[20px] bg-[var(--surface)] p-4 transition-colors sm:p-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 flex-1 items-start gap-3.5">
        <div
          className={`date-badge tabular-nums ${completed ? 'soft' : ''}`}
          aria-hidden="true"
        >
          {dayNumber}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <Link
              to={`/tasks/${task.id}`}
              className={`truncate text-base font-bold text-[var(--text)] no-underline transition-colors hover:text-[var(--plum)] ${
                completed ? 'line-through opacity-70' : ''
              }`}
            >
              {task.title}
            </Link>
            <span
              className={`text-xs font-semibold whitespace-nowrap ${
                PRIORITY_TEXT_CLASS[task.priority] || 'text-[var(--muted)]'
              }`}
            >
              {task.priority} priority
            </span>
          </div>

          {task.description && (
            <p className="mt-1 line-clamp-2 text-sm text-[var(--muted)]">{task.description}</p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--muted)]">
            {course ? (
              <Link
                to={`/courses/${course.id}`}
                className="font-semibold text-[var(--plum)] no-underline hover:underline dark:text-purple-300"
              >
                {course.code ? `${course.code} · ${course.name}` : course.name}
              </Link>
            ) : (
              <span className="font-medium">General</span>
            )}
            <span aria-hidden="true">·</span>
            <span className={`tabular-nums ${overdue ? 'font-semibold text-rose-700 dark:text-rose-300' : ''}`}>
              Due {formatDueDate(task.dueDate)}
              {overdue ? ' (Overdue)' : ''}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
        <label className="sr-only" htmlFor={`status-${task.id}`}>
          Status for {task.title}
        </label>
        <select
          id={`status-${task.id}`}
          value={task.status}
          disabled={isUpdating}
          onChange={(event) => onStatusChange(task, event.target.value)}
          className="h-9 cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--text)] outline-none transition-colors focus:border-[var(--plum)] disabled:opacity-60"
        >
          {TASK_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => onEdit(task)}
          disabled={isUpdating}
          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs font-semibold whitespace-nowrap text-[var(--text)] transition-colors hover:border-[var(--plum)] focus-visible:outline-2 focus-visible:outline-[var(--plum)] disabled:opacity-50"
          aria-label={`Edit ${task.title}`}
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit</span>
        </button>

        <button
          type="button"
          onClick={() => onDelete(task)}
          disabled={isUpdating}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] transition-colors hover:border-rose-300 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-rose-500 disabled:opacity-50 dark:hover:border-rose-800 dark:hover:text-rose-300"
          aria-label={`Delete ${task.title}`}
          title="Delete task"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <Link
          to={`/tasks/${task.id}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--plum)] text-white no-underline transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--plum)]"
          aria-label={`Open details for ${task.title}`}
          title="View details"
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
