import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';
import { ConfirmModal} from '../components/ui/ConfirmModal';
import TaskFiltersBar from '../components/tasks/TaskFiltersBar';
import TaskRow from '../components/tasks/TaskRow';
import TaskFormModal from '../components/tasks/TaskFormModal';
import ConfirmDeleteModal from '../components/tasks/ConfirmDeleteModal';
import {
  DEFAULT_FILTERS,
  countActiveFilters,
  filterAndSortTasks,
  getTaskStats,
} from '../utils/taskHelpers';


export default function TasksList() {
  const {
    courses,
    tasks,
    loading,
    error,
    fetchAll,
    quickSearch,
    setQuickSearch,
    quickTaskOpen,
    setQuickTaskOpen,
    addTask,
    updateTask,
    deleteTask,
  } = useApp();

  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [modalState, setModalState] = useState({ open: false, task: null });
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [updatingTaskId, setUpdatingTaskId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const isFormOpen = modalState.open || quickTaskOpen;
  const activeTask = quickTaskOpen ? null : modalState.task;

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 3500);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const courseMap = useMemo(
    () => Object.fromEntries(courses.map((course) => [String(course.id), course])),
    [courses]
  );

  const stats = useMemo(() => getTaskStats(tasks), [tasks]);

  const visibleTasks = useMemo(
    () => filterAndSortTasks(tasks, { ...filters, search: quickSearch }),
    [tasks, filters, quickSearch]
  );

  const activeFilterCount = countActiveFilters({ ...filters, search: quickSearch });

  const showFeedback = (type, message) => {
    setFeedback({ type, message });
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setQuickSearch('');
  };

  const openCreateModal = () => {
    setQuickTaskOpen(false);
    setModalState({ open: true, task: null });
  };

  const openEditModal = (task) => {
    setQuickTaskOpen(false);
    setModalState({ open: true, task });
  };

  const closeFormModal = () => {
    setQuickTaskOpen(false);
    setModalState({ open: false, task: null });
  };

  const handleFormSubmit = async (payload) => {
    if (activeTask) {
      await updateTask(activeTask.id, payload);
      showFeedback('success', `Updated "${payload.title}".`);
    } else {
      await addTask(payload);
      showFeedback('success', `Added "${payload.title}".`);
    }
  };

  const handleStatusChange = async (task, nextStatus) => {
    if (task.status === nextStatus) return;
    setUpdatingTaskId(task.id);
    try {
      await updateTask(task.id, { status: nextStatus });
      showFeedback('success', `"${task.title}" moved to ${nextStatus}.`);
    } catch (err) {
      showFeedback('error', err?.message || 'Could not update task status.');
    } finally {
      setUpdatingTaskId(null);
    }
  };

  const openDeleteModal = (task) => {
    setDeleteError('');
    setTaskToDelete(task);
  };

  const closeDeleteModal = () => {
    if (deleting) return;
    setDeleteError('');
    setTaskToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    setDeleting(true);
    setDeleteError('');
    try {
      await deleteTask(taskToDelete.id);
      showFeedback('success', `Deleted "${taskToDelete.title}".`);
      setTaskToDelete(null);
    } catch (err) {
      setDeleteError(err?.message || 'Could not delete task. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <LoadingState message="Loading tasks..." />;
  if (error) return <ErrorState message={error} onRetry={fetchAll} />;

  return (
    <div className="stack lg">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text)]">
          Tasks List
        </h2>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-[var(--muted)] tabular-nums">
          <span>{stats.total} total</span>
          <span aria-hidden="true">·</span>
          <span>{stats.todo} to do</span>
          <span aria-hidden="true">·</span>
          <span>{stats.inProgress} in progress</span>
          <span aria-hidden="true">·</span>
          <span>{stats.completed} completed</span>
          {stats.overdue > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-rose-700 dark:text-rose-300">
                {stats.overdue} overdue
              </span>
            </>
          )}
        </p>
      </div>

      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-medium ${
            feedback.type === 'error'
              ? 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200'
              : 'border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-900/60 dark:bg-teal-950/40 dark:text-teal-200'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {feedback.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
            {feedback.message}
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="cursor-pointer rounded-lg p-1 opacity-75 transition-opacity hover:opacity-100"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <TaskFiltersBar
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        courses={courses}
        stats={stats}
        activeFilterCount={activeFilterCount}
      />

      <section className="panel space-y-3" aria-label="Tasks results">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h3>
            {activeFilterCount > 0 ? 'Filtered Tasks' : 'All Tasks'}
          </h3>
          <span className="text-xs font-medium text-[var(--muted)] tabular-nums">
            Showing {visibleTasks.length} of {tasks.length}
          </span>
        </div>

        {tasks.length === 0 ? (
          <div className="rounded-[20px] bg-[var(--surface)] p-4">
            <EmptyState
              title="No tasks yet"
              description="Create your first assignment or study task to start tracking deadlines."
              action={
                <button type="button" onClick={openCreateModal} className="btn">
                  Add First Task
                </button>
              }
            />
          </div>
        ) : visibleTasks.length === 0 ? (
          <div className="rounded-[20px] bg-[var(--surface)] p-4">
            <EmptyState
              title="No matching tasks"
              description="Try adjusting your search query or clearing active filters."
              action={
                <button type="button" onClick={handleResetFilters} className="btn ghost">
                  Clear Filters
                </button>
              }
            />
          </div>
        ) : (
          <div className="stack">
            {visibleTasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                course={courseMap[String(task.courseId)]}
                isUpdating={String(updatingTaskId) === String(task.id)}
                onStatusChange={handleStatusChange}
                onEdit={openEditModal}
                onDelete={openDeleteModal}
              />
            ))}
          </div>
        )}
      </section>

      <TaskFormModal
        open={isFormOpen}
        initialTask={activeTask}
        courses={courses}
        onClose={closeFormModal}
        onSubmit={handleFormSubmit}
      />
      
   <ConfirmModal
    open={Boolean(taskToDelete)}
    title="Delete task?"
    message={
        taskToDelete
            ? `"${taskToDelete.title}" will be deleted. This can't be undone.`
            : ""
    }
    confirmLabel="Delete task"
    loading={deleting}
    onConfirm={handleConfirmDelete}
    onCancel={() => setTaskToDelete(null)}
/>
      

    </div>
  );
} 