import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { FiMail, FiLock, FiUser, FiActivity } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Login = () => {
  const { login } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('student'); // 'student' or 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      showToast("Please enter both email and password", "warning");
      return;
    }

    setLoading(true);
    try {
      const result = await login(email, password);
      showToast("Access Authorized! Welcome back.", "success");
      
      if (result.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } catch (err) {
      showToast(err.message || "Invalid login credentials", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-50 dark:bg-brand-950 flex items-center justify-center p-6 relative font-sans overflow-hidden">
      
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-blue-600/10 dark:bg-blue-900/20 blur-[80px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-8 shadow-2xl relative z-10"
      >
        
        {/* Emblem branding */}
        <div className="flex flex-col items-center gap-2 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xl font-black font-sans shadow-lg shadow-blue-500/20">
            N
          </div>
          <h2 className="font-extrabold text-xl tracking-tight text-brand-900 dark:text-white font-sans text-center">
            Sign In to Portal
          </h2>
          <p className="text-xs text-brand-400">National Scholarship Merit Registry</p>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-2 p-1 bg-brand-100/60 dark:bg-brand-900/60 rounded-2xl mb-6">
          <button
            onClick={() => { setActiveTab('student'); setEmail(''); setPassword(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all ${activeTab === 'student' ? 'bg-white dark:bg-brand-800 text-blue-600 dark:text-white shadow-md' : 'text-brand-500 hover:text-brand-700 dark:hover:text-brand-300'}`}
          >
            <FiUser className="w-4 h-4" /> Student
          </button>
          <button
            onClick={() => { setActiveTab('admin'); setEmail(''); setPassword(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all ${activeTab === 'admin' ? 'bg-white dark:bg-brand-800 text-blue-600 dark:text-white shadow-md' : 'text-brand-500 hover:text-brand-700 dark:hover:text-brand-300'}`}
          >
            <FiActivity className="w-4 h-4" /> Admin
          </button>
        </div>

        {/* Form panel */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-brand-600 dark:text-brand-300 uppercase tracking-wider font-sans">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute top-1/2 left-4 -translate-y-1/2 text-brand-400 w-5 h-5" />
              <input
                type="email"
                placeholder={activeTab === 'student' ? 'student@scholarship.gov.in' : 'admin@scholarship.gov.in'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-brand-200 dark:border-brand-800 bg-transparent focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-sans tracking-wide outline-none transition-all dark:text-white"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-brand-600 dark:text-brand-300 uppercase tracking-wider font-sans">
                Access Password
              </label>
            </div>
            <div className="relative">
              <FiLock className="absolute top-1/2 left-4 -translate-y-1/2 text-brand-400 w-5 h-5" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-brand-200 dark:border-brand-800 bg-transparent focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm outline-none transition-all dark:text-white"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 flex items-center justify-center font-sans tracking-wide"
          >
            {loading ? 'Validating Token...' : `Authorized Portal Login`}
          </button>
        </form>

        {activeTab === 'student' && (
          <p className="mt-6 text-center text-xs text-brand-400">
            Don't have a profile yet?{' '}
            <Link to="/register" className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">
              Create student register
            </Link>
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default Login;
