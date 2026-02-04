const Toast = ({ message, onClose }) => {
  if (!message) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      <span>{message}</span>
      <button className="toast-close" onClick={onClose} aria-label="Dismiss toast">
        ×
      </button>
    </div>
  );
};

export default Toast;
