import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useItemStore } from '../../store/useItemStore';
import './Toast.css';

export const Toast: React.FC = () => {
  const { toast, hideToast } = useItemStore();

  if (!toast.visible) return null;

  return (
    <div className={`app-toast toast-${toast.type}`} role="alert">
      <div className="toast-icon">
        {toast.type === 'success' && <CheckCircle2 size={18} className="text-emerald-500" />}
        {toast.type === 'info' && <Info size={18} className="text-indigo-500" />}
        {toast.type === 'error' && <AlertTriangle size={18} className="text-rose-500" />}
      </div>
      <span className="toast-message">{toast.message}</span>
      <button className="toast-close-btn" onClick={hideToast} aria-label="Dismiss toast">
        <X size={14} />
      </button>
    </div>
  );
};
