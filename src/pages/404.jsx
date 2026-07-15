import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiAlertCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-brand-50 dark:bg-brand-950 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-blue-500/10 dark:bg-blue-900/20 blur-[70px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center relative z-10 glass p-8 md:p-12 rounded-3xl border border-brand-200/50 dark:border-brand-800/30 max-w-md w-full shadow-2xl flex flex-col items-center gap-6"
      >
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 flex items-center justify-center">
          <FiAlertCircle className="w-10 h-10" />
        </div>
        <div>
          <h1 className="text-6xl font-black text-brand-900 dark:text-white leading-none font-sans">404</h1>
          <h2 className="text-lg font-bold text-brand-800 dark:text-brand-100 mt-3 font-sans">Registry Record Not Found</h2>
          <p className="text-xs text-brand-450 dark:text-brand-400 mt-2 leading-relaxed">
            The portal page or scholarship registry ID you requested is either unavailable, deleted, or you lack access permissions.
          </p>
        </div>
        <Link 
          to="/"
          className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md shadow-indigo-500/10"
        >
          <FiHome className="w-4 h-4" /> Go to Homepage
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
