export const TASK_STATUSES = ['To Do', 'In Progress', 'Completed'];

export const TASK_PRIORITIES = ['High', 'Medium', 'Low'];

export const PRIORITY_WEIGHT = {
  High: 3,
  Medium: 2,
  Low: 1,
};

export const SORT_OPTIONS = [
  { value: 'due-asc', label: 'Due Date: Soonest first' },
  { value: 'due-desc', label: 'Due Date: Latest first' },
  { value: 'priority-desc', label: 'Priority: High to Low' },
  { value: 'priority-asc', label: 'Priority: Low to High' },
  { value: 'updated-desc', label: 'Recently Updated' },
];

export const DEFAULT_FILTERS = {
  status: 'All',
  priority: 'All',
  courseId: 'All',
  sortBy: 'due-asc',
};

/**
 * Returns today's local date string in YYYY-MM-DD format for date comparisons.
 */
function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Checks whether an incomplete task's due date is strictly before today.
 */
export function isTaskOverdue(task) {
  if (!task?.dueDate || task.status === 'Completed') return false;
  return task.dueDate < getTodayKey();
}

/**
 * Formats a YYYY-MM-DD date string into a short readable date (e.g., "Dec 23, 2026").
 */
export function formatDueDate(dateString) {
  if (!dateString) return 'No due date';
  const [year, month, day] = dateString.split('-').map(Number);
  if (!year || !month || !day) return dateString;
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Extracts day number safely from YYYY-MM-DD without timezone shifting.
 */
export function getDueDayNumber(dateString) {
  if (!dateString) return '--';
  const parts = dateString.split('-');
  return parts.length === 3 ? String(Number(parts[2])) : '--';
}

/**
 * Computes summary counts for tasks.
 */
export function getTaskStats(tasks) {
  return tasks.reduce(
    (acc, task) => {
      acc.total += 1;
      if (task.status === 'To Do') acc.todo += 1;
      else if (task.status === 'In Progress') acc.inProgress += 1;
      else if (task.status === 'Completed') acc.completed += 1;
      if (isTaskOverdue(task)) acc.overdue += 1;
      return acc;
    },
    { total: 0, todo: 0, inProgress: 0, completed: 0, overdue: 0 }
  );
}

/**
 * Applies combined search, status, priority, and course filters, then sorts the result.
 */
export function filterAndSortTasks(
  tasks,
  { search = '', status = 'All', priority = 'All', courseId = 'All', sortBy = 'due-asc' }
) {
  const query = search.trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    const matchesSearch =
      !query ||
      (task.title || '').toLowerCase().includes(query) ||
      (task.description || '').toLowerCase().includes(query);

    const matchesStatus = status === 'All' || task.status === status;
    const matchesPriority = priority === 'All' || task.priority === priority;
    const matchesCourse =
      courseId === 'All' || String(task.courseId) === String(courseId);

    return matchesSearch && matchesStatus && matchesPriority && matchesCourse;
  });

  return [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'due-asc': {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      case 'due-desc': {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return b.dueDate.localeCompare(a.dueDate);
      }
      case 'priority-desc': {
        const diff = (PRIORITY_WEIGHT[b.priority] || 0) - (PRIORITY_WEIGHT[a.priority] || 0);
        if (diff !== 0) return diff;
        return (a.dueDate || '9999-99-99').localeCompare(b.dueDate || '9999-99-99');
      }
      case 'priority-asc': {
        const diff = (PRIORITY_WEIGHT[a.priority] || 0) - (PRIORITY_WEIGHT[b.priority] || 0);
        if (diff !== 0) return diff;
        return (a.dueDate || '9999-99-99').localeCompare(b.dueDate || '9999-99-99');
      }
      case 'updated-desc':
      default:
        return (b.updatedAt || '').localeCompare(a.updatedAt || '');
    }
  });
}

/**
 * Counts how many optional filter controls are currently active.
 */
export function countActiveFilters({ search = '', status, priority, courseId }) {
  let count = 0;
  if (search.trim()) count += 1;
  if (status !== 'All') count += 1;
  if (priority !== 'All') count += 1;
  if (courseId !== 'All') count += 1;
  return count;
}
