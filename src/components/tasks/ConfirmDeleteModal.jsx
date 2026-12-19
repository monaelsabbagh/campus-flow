import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle } from 'lucide-react';

/**
 * Reusable confirmation modal rendered through React Portal.
 * Used before destructive actions like deleting a task.
 */
function ConfirmDeleteDialog({
  title,
  message,
  confirmLabel,
  loading,
  error,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !loading) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCancel, loading]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171219]/60 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onCancel();
        }
      }}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-md rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] shadow-xl">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 id="confirm-modal-title" className="text-base font-bold">
              {title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{message}</p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
          >
            {error}
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="btn ghost whitespace-nowrap disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="cursor-pointer rounded-[10px] border-0 bg-rose-600 px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-rose-500 disabled:opacity-50"
          >
            {loading ? 'Deleting...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmDeleteModal({
  open,
  title = 'Delete Task',
  message = 'Are you sure you want to delete this task? This action cannot be undone.',
  confirmLabel = 'Delete Task',
  loading = false,
  error = '',
  onCancel,
  onConfirm,
}) {
  if (!open) return null;

  const portalTarget = document.getElementById('modal-root') || document.body;

  return createPortal(
    <ConfirmDeleteDialog
      title={title}
      message={message}
      confirmLabel={confirmLabel}
      loading={loading}
      error={error}
      onCancel={onCancel}
      onConfirm={onConfirm}
    />,
    portalTarget
  );
}
