import { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export function FeedbackBanner({ feedback, onDismiss, duration = 3500 }) {
  useEffect(() => {
    if (!feedback?.message || !duration) return;
    const timer = setTimeout(() => {
      onDismiss?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [feedback, duration, onDismiss]);

  if (!feedback?.message) return null;

  const isError = feedback.type === 'error';

  return (
    <div
      className={`feedback-banner ${isError ? 'error' : 'success'}`}
      role={isError ? 'alert' : 'status'}
    >
      <div className="row gap">
        {isError ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />}
        <span>{feedback.message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          className="feedback-close"
          aria-label="Dismiss message"
          onClick={onDismiss}
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}

export default FeedbackBanner;
