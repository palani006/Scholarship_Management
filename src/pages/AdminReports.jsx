import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import { useNotification } from '../context/NotificationContext';
import { FiDownload, FiFileText, FiActivity, FiSearch } from 'react-icons/fi';

const AdminReports = () => {
  const { showToast } = useNotification();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchLogs = async () => {
    try {
      const res = await api.get('/admin/audit-logs');
      setLogs(res.data);
    } catch (err) {
      showToast("Could not load security audit logs", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleDownload = (endpoint, fileName) => {
    showToast(`Compiling and downloading ${fileName}...`, "info");
    window.open(`${import.meta.env.VITE_API_URL || 'http://localhost:8000/api'}/admin/${endpoint}`, '_blank');
  };

  if (loading) return <Loader />;

  const filteredLogs = logs.filter(l => 
    l.action.toLowerCase().includes(search.toLowerCase()) ||
    l.details?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-6 font-sans">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-brand-900 dark:text-white">Reports & Security Audits</h1>
        <p className="text-xs text-brand-450 dark:text-brand-400 mt-1">Export official data logs and inspect active admin activities.</p>
      </div>

      {/* Reports Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Applications Export Card */}
        <div className="glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold text-brand-850 dark:text-white flex items-center gap-1.5"><FiFileText className="text-blue-500" /> Student Applications Reports</h3>
            <p className="text-xs text-brand-400 mt-1">Compiled status sheets of all submissions, branch categories, and sanction details.</p>
          </div>
          <div className="flex gap-3 text-xs">
            <button
              onClick={() => handleDownload('reports/applications/excel', 'applications_report.xlsx')}
              className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-emerald-500/10"
            >
              <FiDownload /> Export Excel
            </button>
            <button
              onClick={() => handleDownload('reports/applications/pdf', 'applications_report.pdf')}
              className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-indigo-500/10"
            >
              <FiDownload /> Export PDF
            </button>
          </div>
        </div>

        {/* Scholarships Catalog Export */}
        <div className="glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold text-brand-850 dark:text-white flex items-center gap-1.5"><FiFileText className="text-indigo-500" /> Scholarships Catalog Reports</h3>
            <p className="text-xs text-brand-400 mt-1">Official registry lists containing provider ministries, limits, and sanction budgets.</p>
          </div>
          <div className="flex gap-3 text-xs">
            <button
              onClick={() => handleDownload('reports/scholarships/excel', 'scholarships_catalog.xlsx')}
              className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-emerald-500/10"
            >
              <FiDownload /> Export Excel
            </button>
            <button
              onClick={() => handleDownload('reports/scholarships/pdf', 'scholarships_catalog.pdf')}
              className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-indigo-500/10"
            >
              <FiDownload /> Export PDF
            </button>
          </div>
        </div>

      </div>

      {/* Audit Trails Logs Table */}
      <div className="glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="font-extrabold text-sm text-brand-850 dark:text-white flex items-center gap-1.5"><FiActivity className="text-blue-500 animate-pulse" /> Complete Audit Log Trails</h3>
          <div className="relative w-full sm:w-64">
            <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-brand-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search audit actions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          {filteredLogs.length === 0 ? (
            <p className="text-xs text-brand-400 text-center py-6">No audits found</p>
          ) : (
            <table className="w-full text-left text-[11px] border-collapse">
              <thead>
                <tr className="border-b border-brand-200 dark:border-brand-800/50 text-brand-400 font-bold">
                  <th className="pb-2">Audit ID</th>
                  <th className="pb-2">Trigger Action</th>
                  <th className="pb-2">Security/Audit Details</th>
                  <th className="pb-2">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-100 dark:divide-brand-800/40 text-brand-700 dark:text-brand-300">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-brand-50/20 dark:hover:bg-brand-900/10">
                    <td className="py-3 font-mono">AUD-{log.id.toString().padStart(4, '0')}</td>
                    <td className="py-3 font-bold text-brand-850 dark:text-white">{log.action}</td>
                    <td className="py-3 pr-2">{log.details}</td>
                    <td className="py-3">{new Date(log.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

    </div>
  );
};

export default AdminReports;
