import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNotification } from '../context/NotificationContext';
import api from '../services/api';
import { FiBell, FiSun, FiMoon, FiLogOut, FiUser, FiMenu } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useNotification();
  const [notifications, setNotifications] = useState([]);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications/');
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotifications();
      // Poll every 30s
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const markAllAsRead = async () => {
    try {
      await api.put('/notifications/read-all');
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
      showToast("All notifications marked as read", "info");
    } catch (err) {
      showToast("Error updating status", "error");
    }
  };

  const handleNotificationClick = async (notifId) => {
    try {
      await api.put(`/notifications/${notifId}/read`);
      setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, is_read: true } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const userDisplayName = user?.role_rel.name === 'admin' 
    ? user.admin_profile?.name || 'Administrator' 
    : user?.student_profile?.name || 'Student';

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-brand-200/50 dark:border-brand-800/30 flex items-center justify-between px-6 py-4">
      {/* Left side: branding/toggle */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuClick}
          className="p-2 md:hidden rounded-lg hover:bg-brand-100 dark:hover:bg-brand-800 transition-colors"
        >
          <FiMenu className="w-5 h-5 text-brand-600 dark:text-brand-300" />
        </button>
        <span className="font-extrabold text-lg bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent hidden sm:inline-block font-sans tracking-wide">
          NATIONAL SCHOLARSHIP PORTAL
        </span>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-brand-100/50 dark:bg-brand-800/40 text-brand-600 dark:text-brand-300 hover:bg-brand-200/50 dark:hover:bg-brand-700/40 transition-colors"
        >
          {theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifDropdown(!showNotifDropdown)}
            className="p-2 rounded-xl bg-brand-100/50 dark:bg-brand-800/40 text-brand-600 dark:text-brand-300 hover:bg-brand-200/50 dark:hover:bg-brand-700/40 transition-colors relative"
          >
            <FiBell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-rose-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold font-sans animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifDropdown && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-3 w-80 glass rounded-2xl shadow-xl border border-brand-200/60 dark:border-brand-800/50 overflow-hidden z-50 text-left"
              >
                <div className="p-4 border-b border-brand-200/50 dark:border-brand-800/40 flex justify-between items-center bg-brand-50/50 dark:bg-brand-900/50">
                  <span className="font-semibold text-sm text-brand-800 dark:text-brand-100">Alert Center</span>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllAsRead} 
                      className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="p-4 text-xs text-center text-brand-400">No new notifications</p>
                  ) : (
                    notifications.map(notif => (
                      <div 
                        key={notif.id}
                        onClick={() => handleNotificationClick(notif.id)}
                        className={`p-3 border-b border-brand-100 dark:border-brand-800/30 text-xs cursor-pointer hover:bg-brand-100/30 dark:hover:bg-brand-800/20 transition-colors ${!notif.is_read ? 'bg-blue-50/30 dark:bg-blue-900/10 font-medium' : ''}`}
                      >
                        <p className="text-brand-700 dark:text-brand-200">{notif.message}</p>
                        <span className="text-[10px] text-brand-400">{new Date(notif.created_at).toLocaleString()}</span>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Info & Logout */}
        <div className="flex items-center gap-3 border-l border-brand-200 dark:border-brand-800 pl-4">
          <div className="hidden md:flex flex-col text-right">
            <span className="text-sm font-semibold text-brand-800 dark:text-brand-200">{userDisplayName}</span>
            <span className="text-xs text-brand-400 capitalize">{user?.role_rel.name} Account</span>
          </div>
          
          <button
            onClick={logout}
            className="p-2 rounded-xl bg-rose-50/50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100/50 dark:hover:bg-rose-900/30 transition-colors"
            title="Log Out"
          >
            <FiLogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
