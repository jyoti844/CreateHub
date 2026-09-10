import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const ErrorAlert = ({ message, type = 'error', onClose }) => {
  if (!message) return null;

  return (
    <div className={`alert ${type === 'error' ? 'alert-error' : 'alert-success'}`}>
      {type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
      <span style={{ flex: 1 }}>{message}</span>
      {onClose && (
        <button onClick={onClose} style={{ color: 'inherit', fontWeight: 'bold' }}>
          ✕
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;
