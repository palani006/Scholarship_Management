import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FiGrid, FiList, FiFileText, FiUser, FiMessageSquare, FiLogOut, FiActivity, FiX 
} from 'react-icons/fi';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const role = user?.role_rel.name;

  const studentLinks = [
    { to: '/student/dashboard', label: 'Overview', icon: <FiGrid className="w-5 h-5" /> },
    { to: '/student/scholarships', label: 'Scholarships', icon: <FiList className="w-5 h-5" /> },
    { to: '/student/applications', label: 'My Applications', icon: <FiFileText className="w-5 h-5" /> },
    { to: '/student/chatbot', label: 'AI Assistant', icon: <FiMessageSquare className="w-5 h-5" /> },
    { to: '/student/profile', label: 'My Profile', icon: <FiUser className="w-5 h-5" /> },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: <FiGrid className="w-5 h-5" /> },
    { to: '/admin/scholarships', label: 'Scholarships', icon: <FiList className="w-5 h-5" /> },
    { to: '/admin/applications', label: 'Applications', icon: <FiFileText className="w-5 h-5" /> },
    { to: '/admin/reports', label: 'Reports & Logs', icon: <FiActivity className="w-5 h-5" /> },
  ];

  const links = role === 'admin' ? adminLinks : studentLinks;

  const activeStyle = "flex items-center gap-3 px-4 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 text-white shadow-md transition-all font-semibold";
  const inactiveStyle = "flex items-center gap-3 px-4 py-3.5 rounded-xl text-brand-600 dark:text-brand-300 hover:bg-brand-100/50 dark:hover:bg-brand-800/40 hover:text-brand-900 dark:hover:text-white transition-all";

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 glass border-r border-brand-200/50 dark:border-brand-800/30 flex flex-col p-5 transform transition-transform duration-300 md:translate-x-0 md:static md:h-screen ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      
      {/* Mobile Close Button */}
      <div className="flex justify-between items-center mb-6 md:hidden">
        <span className="font-extrabold text-sm text-brand-800 dark:text-brand-100 font-sans tracking-wide">NAVIGATION</span>
        <button 
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-brand-100 dark:hover:bg-brand-800 transition-colors"
        >
          <FiX className="w-5 h-5 text-brand-600 dark:text-brand-300" />
        </button>
      </div>

      {/* Emblem Branding */}
      <div className="flex flex-col items-center py-6 mb-4 border-b border-brand-200/50 dark:border-brand-800/30 gap-2">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-700 flex items-center justify-center text-white text-xl font-black font-sans shadow-lg shadow-indigo-500/20">
          N
        </div>
        <div className="text-center">
          <h2 className="font-bold text-sm tracking-wide text-brand-800 dark:text-brand-100 font-sans">NSP SERVICES</h2>
          <span className="text-[10px] text-brand-400 font-medium">Digital India Initiative</span>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 flex flex-col gap-2 overflow-y-auto">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onClose}
            className={({ isActive }) => isActive ? activeStyle : inactiveStyle}
          >
            {link.icon}
            <span className="text-sm font-sans tracking-wide">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Profile Footer */}
      <div className="pt-4 border-t border-brand-200/50 dark:border-brand-800/30">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-left text-rose-600 dark:text-rose-400 hover:bg-rose-50/50 dark:hover:bg-rose-950/20 transition-all font-sans text-sm font-semibold"
        >
          <FiLogOut className="w-5 h-5" />
          <span>Exit Session</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
