import React, { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheckCircle, FiAlertTriangle, FiXCircle, FiInfo, FiX } from 'react-icons/fi';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ showToast }}>
      {children}
      
      {/* Toast container overlay */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-md w-full px-4 md:px-0">
        <AnimatePresence>
          {toasts.map((toast) => (
            <ToastItem
              key={toast.id}
              toast={toast}
              onClose={() => removeToast(toast.id)}
            />
          ))}
        </AnimatePresence>
      </div>
    </NotificationContext.Provider>
  );
};

const ToastItem = ({ toast, onClose }) => {
  const { message, type } = toast;
  
  let bgClass = '';
  let icon = null;
  let borderClass = '';
  
  switch (type) {
    case 'success':
      bgClass = 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-200';
      borderClass = 'border-emerald-200 dark:border-emerald-800';
      icon = <FiCheckCircle className="text-emerald-500 w-5 h-5 flex-shrink-0" />;
      break;
    case 'error':
      bgClass = 'bg-rose-50 dark:bg-rose-950/80 text-rose-800 dark:text-rose-200';
      borderClass = 'border-rose-200 dark:border-rose-800';
      icon = <FiXCircle className="text-rose-500 w-5 h-5 flex-shrink-0" />;
      break;
    case 'warning':
      bgClass = 'bg-amber-50 dark:bg-amber-950/80 text-amber-800 dark:text-amber-200';
      borderClass = 'border-amber-200 dark:border-amber-800';
      icon = <FiAlertTriangle className="text-amber-500 w-5 h-5 flex-shrink-0" />;
      break;
    default:
      bgClass = 'bg-blue-50 dark:bg-blue-950/80 text-blue-800 dark:text-blue-200';
      borderClass = 'border-blue-200 dark:border-blue-800';
      icon = <FiInfo className="text-blue-500 w-5 h-5 flex-shrink-0" />;
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      className={`flex items-start gap-3 p-4 rounded-xl border glass shadow-lg ${bgClass} ${borderClass}`}
    >
      {icon}
      <div className="flex-1 text-sm font-medium leading-5">{message}</div>
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 flex-shrink-0 transition-colors"
      >
        <FiX className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

export const useNotification = () => useContext(NotificationContext);
