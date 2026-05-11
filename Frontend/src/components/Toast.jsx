const Toast = ({ message, type = 'success', onClose }) => {
  return (
    <div className={`toast toast-${type}`} role="status" aria-live="polite">
      <span>{message}</span>
      <button type="button" className="toast-close" onClick={onClose} aria-label="Close toast">
        ×
      </button>
    </div>
  );
};

export default Toast;
