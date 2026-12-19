import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

function ConfirmDialog({ title, message, confirmLabel, cancelLabel, loading, onConfirm, onCancel }) {
  const cancelRef = useRef(null);

  // useRef: focus "Cancel" first, the safest choice for a destructive action
  useEffect(() => {
    cancelRef.current?.focus();
  }, []);

  // Close on Escape (unless a request is running)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !loading) onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel, loading]);

  // createPortal: render the modal directly inside <body>
  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !loading) onCancel();
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
        aria-describedby="confirm-modal-message"
        className="w-full max-w-sm rounded-3xl bg-[var(--surface)] p-6 text-[var(--text)] shadow-xl"
      >
        <h2 id="confirm-modal-title" className="text-lg font-bold">
          {title}
        </h2>
        <p id="confirm-modal-message" className="mt-2 text-sm text-[var(--muted)]">
          {message}
        </p>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            ref={cancelRef}
            className="btn ghost"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Deleting...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function ConfirmModal({
  open,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  loading = false,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;
  return (
    <ConfirmDialog
      title={title}
      message={message}
      confirmLabel={confirmLabel}
      cancelLabel={cancelLabel}
      loading={loading}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
}

export default ConfirmModal;
