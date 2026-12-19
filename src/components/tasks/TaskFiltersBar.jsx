import { RotateCcw } from 'lucide-react';
import { SORT_OPTIONS, TASK_PRIORITIES } from '../../utils/taskHelpers';

/**
 * Combined Status Tabs, Priority/Course Filters, and Sorting controls.
 * Search is driven directly by the shared search input in Layout.jsx.
 */
export default function TaskFiltersBar({
  filters,
  onFilterChange,
  onResetFilters,
  courses,
  stats,
  activeFilterCount,
}) {
  const statusTabs = [
    { value: 'All', label: 'All', count: stats.total },
    { value: 'To Do', label: 'To Do', count: stats.todo },
    { value: 'In Progress', label: 'In Progress', count: stats.inProgress },
    { value: 'Completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <section className="panel space-y-4" aria-label="Task filters and sorting">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-2xl bg-[var(--surface)] p-1"
          role="tablist"
          aria-label="Filter by task status"
        >
          {statusTabs.map((tab) => {
            const isActive = filters.status === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange('status', tab.value)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[var(--plum)] ${
                  isActive
                    ? 'bg-[var(--plum)] text-white'
                    : 'text-[var(--muted)] hover:bg-[var(--bg)] hover:text-[var(--text)]'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`tabular-nums ${isActive ? 'text-white/80' : 'text-[var(--muted)]'}`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-[var(--muted)]">Priority</span>
          <select
            value={filters.priority}
            onChange={(event) => onFilterChange('priority', event.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--plum)]"
          >
            <option value="All">All priorities</option>
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-[var(--muted)]">Course</span>
          <select
            value={filters.courseId}
            onChange={(event) => onFilterChange('courseId', event.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--plum)]"
          >
            <option value="All">All courses</option>
            {courses.map((course) => (
              <option key={course.id} value={String(course.id)}>
                {course.code ? `${course.code} · ${course.name}` : course.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-[var(--muted)]">Sort by</span>
          <select
            value={filters.sortBy}
            onChange={(event) => onFilterChange('sortBy', event.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--plum)]"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-end">
          <button
            type="button"
            onClick={onResetFilters}
            disabled={activeFilterCount === 0}
            className="inline-flex h-[38px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-semibold whitespace-nowrap text-[var(--text)] transition-colors hover:bg-[var(--bg)] disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </section>
  );
}
