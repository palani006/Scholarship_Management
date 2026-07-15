import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import { useNotification } from '../context/NotificationContext';
import { Link } from 'react-router-dom';
import { FiUsers, FiAward, FiClock, FiCheckCircle, FiFileText, FiArrowRight, FiActivity } from 'react-icons/fi';

const AdminDashboard = () => {
  const { showToast } = useNotification();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      setStats(res.data);
    } catch (err) {
      showToast("Could not retrieve statistics", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) return <Loader />;

  // Dynamic calculations for SVG bar chart
  const maxVal = Math.max(...(stats.chart_data?.map(c => c.applications) || [1]), 5);
  const chartHeight = 120;

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-6 font-sans">
      
      {/* Welcome Banner */}
      <div>
        <h1 className="text-2xl font-extrabold text-brand-900 dark:text-white">Admin Administration Portal</h1>
        <p className="text-xs text-brand-450 dark:text-brand-400 mt-1">Review student applications, audit registry activity, and manage scheme listings.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        
        <div className="glass p-5 rounded-2xl border border-brand-200/50 dark:border-brand-800/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-brand-400 uppercase tracking-wider block">Total Students</span>
            <h3 className="text-xl font-black text-brand-850 dark:text-white mt-1">{stats.total_students}</h3>
          </div>
          <div className="p-3 bg-blue-500/10 dark:bg-blue-500/20 rounded-xl text-blue-600"><FiUsers className="w-5 h-5" /></div>
        </div>

        <div className="glass p-5 rounded-2xl border border-brand-200/50 dark:border-brand-800/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-brand-400 uppercase tracking-wider block">Scholarships</span>
            <h3 className="text-xl font-black text-brand-850 dark:text-white mt-1">{stats.total_scholarships}</h3>
          </div>
          <div className="p-3 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-xl text-indigo-600"><FiAward className="w-5 h-5" /></div>
        </div>

        <div className="glass p-5 rounded-2xl border border-brand-200/50 dark:border-brand-800/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-brand-400 uppercase tracking-wider block">Pending claims</span>
            <h3 className="text-xl font-black text-brand-850 dark:text-white mt-1">{stats.applications_pending}</h3>
          </div>
          <div className="p-3 bg-amber-500/10 dark:bg-amber-500/20 rounded-xl text-amber-600"><FiClock className="w-5 h-5" /></div>
        </div>

        <div className="glass p-5 rounded-2xl border border-brand-200/50 dark:border-brand-800/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-brand-400 uppercase tracking-wider block">Approved Claims</span>
            <h3 className="text-xl font-black text-brand-850 dark:text-white mt-1">{stats.applications_approved}</h3>
          </div>
          <div className="p-3 bg-emerald-500/10 dark:bg-emerald-500/20 rounded-xl text-emerald-600"><FiCheckCircle className="w-5 h-5" /></div>
        </div>

        <div className="glass p-5 rounded-2xl border border-brand-200/50 dark:border-brand-800/30 flex items-center justify-between col-span-2 lg:col-span-1">
          <div>
            <span className="text-[10px] font-bold text-brand-400 uppercase tracking-wider block">Rejected Claims</span>
            <h3 className="text-xl font-black text-brand-850 dark:text-white mt-1">{stats.applications_rejected}</h3>
          </div>
          <div className="p-3 bg-rose-500/10 dark:bg-rose-500/20 rounded-xl text-rose-600"><FiFileText className="w-5 h-5" /></div>
        </div>

      </div>

      {/* Analytics chart and logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* SVG Chart Card */}
        <div className="glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 flex flex-col justify-between lg:col-span-1">
          <div>
            <h2 className="text-sm font-bold text-brand-850 dark:text-white mb-2">Claim Applications Trend</h2>
            <p className="text-[10px] text-brand-400">Claims submitted per calendar month</p>
          </div>
          
          {/* Custom SVG Bar Chart */}
          <div className="my-6 flex justify-center items-end h-[120px] w-full">
            <svg viewBox={`0 0 300 ${chartHeight}`} className="w-full h-full">
              {stats.chart_data?.map((item, idx) => {
                const barWidth = 30;
                const barGap = 15;
                const x = idx * (barWidth + barGap) + 20;
                const barHeight = (item.applications / maxVal) * (chartHeight - 30);
                const y = chartHeight - barHeight - 20;

                return (
                  <g key={item.month}>
                    {/* Bar */}
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      rx="4"
                      fill="url(#barGradient)"
                      className="transition-all hover:opacity-85 duration-300"
                    />
                    {/* Count Text */}
                    <text
                      x={x + barWidth / 2}
                      y={y - 5}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="bold"
                      fill="currentColor"
                      className="text-brand-600 dark:text-brand-300"
                    >
                      {item.applications}
                    </text>
                    {/* Month Label */}
                    <text
                      x={x + barWidth / 2}
                      y={chartHeight - 5}
                      textAnchor="middle"
                      fontSize="8"
                      fill="currentColor"
                      className="text-brand-400"
                    >
                      {item.month.split('-')[1]}/{item.month.split('-')[0].slice(2)}
                    </text>
                  </g>
                );
              })}
              {/* SVG Gradient definitions */}
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          
          <div className="text-center">
            <Link 
              to="/admin/applications"
              className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center justify-center gap-1"
            >
              Manage Submissions <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Audit Activity Logs */}
        <div className="lg:col-span-2 glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-brand-850 dark:text-white mb-2 flex items-center gap-1.5"><FiActivity className="text-blue-500" /> Recent Administrative Audit Logs</h2>
            <p className="text-[10px] text-brand-400 mb-4">Logging security checks and registry access audits.</p>
          </div>

          <div className="flex-1 space-y-3.5 overflow-y-auto max-h-[160px] pr-2">
            {stats.recent_activities?.length === 0 ? (
              <p className="text-xs text-brand-400 text-center py-6">No audits registered today</p>
            ) : (
              stats.recent_activities.map((act) => (
                <div key={act.id} className="flex justify-between items-start gap-4 text-xs border-b border-brand-100 dark:border-brand-800/35 pb-2">
                  <div>
                    <span className="font-semibold text-brand-700 dark:text-brand-200 block">{act.action}</span>
                    <span className="text-[10px] text-brand-400 block">{act.details}</span>
                  </div>
                  <div className="text-right text-[9px] text-brand-400">
                    <span className="block font-bold">{act.user.split('@')[0]}</span>
                    <span>{act.timestamp.split(' ')[1]}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="text-center pt-4">
            <Link 
              to="/admin/reports"
              className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center justify-center gap-1"
            >
              Export System Reports <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
