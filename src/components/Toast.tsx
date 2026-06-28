import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'error';
  duration?: number;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export default function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div className="fixed top-5 right-5 z-[100] flex flex-col gap-3 w-full max-w-sm pointer-events-none" id="toast-container">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

interface ToastItemProps {
  key?: string;
  toast: ToastMessage;
  onDismiss: (id: string) => void;
}

function ToastItem({ toast, onDismiss }: ToastItemProps) {
  const { id, message, type = 'success', duration = 4000 } = toast;

  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(id);
    }, duration);
    return () => clearTimeout(timer);
  }, [id, duration, onDismiss]);

  const config = {
    success: {
      bg: 'bg-[#FDFBF7] border-l-4 border-l-[#5A5A40]',
      icon: <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />,
      text: 'text-[#2D2D2A]',
    },
    error: {
      bg: 'bg-rose-50 border-l-4 border-l-rose-500',
      icon: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
      text: 'text-rose-950',
    },
    info: {
      bg: 'bg-[#F5F5F0] border-l-4 border-l-[#D4A373]',
      icon: <Info className="w-5 h-5 text-[#D4A373] shrink-0" />,
      text: 'text-[#5A5A40]',
    }
  }[type] || {
    bg: 'bg-[#FDFBF7] border-l-4 border-l-[#5A5A40]',
    icon: <CheckCircle className="w-5 h-5 text-[#5A5A40] shrink-0" />,
    text: 'text-[#2D2D2A]',
  };

  return (
    <motion.div
      id={`toast-item-${id}`}
      layout
      initial={{ opacity: 0, y: -20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-lg border border-[#E6E1D6] ${config.bg} ${config.text} min-w-[280px] max-w-full backdrop-blur-xs`}
    >
      <div className="mt-0.5">{config.icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold leading-normal font-sans">
          {message}
        </p>
      </div>
      <button
        onClick={() => onDismiss(id)}
        className="text-[#7C7A72] hover:text-[#5A5A40] transition-colors p-0.5 hover:bg-[#F5F5F0] rounded-lg cursor-pointer shrink-0"
        aria-label="Dismiss notification"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
}
