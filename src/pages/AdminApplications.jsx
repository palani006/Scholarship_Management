import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import { useNotification } from '../context/NotificationContext';
import { FiCheckCircle, FiXCircle, FiAlertCircle, FiDownload, FiUser, FiInfo, FiX, FiCheck } from 'react-icons/fi';

const AdminApplications = () => {
  const { showToast } = useNotification();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedApp, setSelectedApp] = useState(null);
  const [remarks, setRemarks] = useState('');

  const fetchApplications = async () => {
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      const res = await api.get('/applications/admin/all', { params });
      setApplications(res.data);
    } catch (err) {
      showToast("Error updating application registry", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [statusFilter]);

  const handleReview = async (appId, status) => {
    try {
      const res = await api.put(`/applications/${appId}/review`, {
        status,
        remarks: remarks || null,
      });
      setApplications(prev => prev.map(a => a.id === appId ? res.data : a));
      showToast(`Application review updated to: ${status.toUpperCase()}`, "success");
      setSelectedApp(null);
      setRemarks('');
    } catch (err) {
      showToast("Error committing review status", "error");
    }
  };

  const downloadFile = (docId, filename) => {
    window.open(`${import.meta.env.VITE_API_URL || 'http://localhost:8000/api'}/applications/documents/download/${docId}`, '_blank');
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-900 dark:text-white">Review Student Claims</h1>
          <p className="text-xs text-brand-450 dark:text-brand-400 mt-1">Audit verification documents and update sanction statuses.</p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="p-3 border border-brand-200 dark:border-brand-800 bg-transparent dark:bg-brand-900 rounded-xl text-xs outline-none text-brand-800 dark:text-white font-semibold"
        >
          <option value="">All Applications</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="changes_requested">Changes Requested</option>
        </select>
      </div>

      {/* Grid listing */}
      <div className="glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 overflow-hidden">
        <div className="overflow-x-auto">
          {applications.length === 0 ? (
            <p className="text-xs text-brand-400 text-center py-8">No applications found matching filters.</p>
          ) : (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-brand-200 dark:border-brand-800/50 text-brand-400 font-bold">
                  <th className="pb-3">App ID</th>
                  <th className="pb-3">Applicant Name</th>
                  <th className="pb-3">CGPA</th>
                  <th className="pb-3">Income</th>
                  <th className="pb-3">Scholarship</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-100 dark:divide-brand-800/40">
                {applications.map((app) => (
                  <tr key={app.id} className="text-brand-700 dark:text-brand-200 hover:bg-brand-50/30 dark:hover:bg-brand-900/10">
                    <td className="py-4 font-mono font-medium">SCH-APP-{app.id.toString().padStart(4, '0')}</td>
                    <td className="py-4 font-bold pr-2">{app.student?.name}</td>
                    <td className="py-4 font-semibold">{app.student?.cgpa}</td>
                    <td className="py-4">₹{app.student?.family_income.toLocaleString()}</td>
                    <td className="py-4 max-w-[150px] truncate">{app.scholarship?.name}</td>
                    <td className="py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${app.status === 'approved' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-450' : app.status === 'pending' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-450' : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-455'}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <button
                        onClick={() => { setSelectedApp(app); setRemarks(app.remarks || ''); }}
                        className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-500/10 transition-colors"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Review Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-950/60 backdrop-blur-md p-4">
          <div className="w-full max-w-2xl bg-white dark:bg-brand-900 rounded-3xl shadow-2xl border border-brand-200 dark:border-brand-800/80 p-6 overflow-y-auto max-h-[90vh] space-y-5">
            
            <div className="flex justify-between items-center border-b border-brand-200 dark:border-brand-800 pb-3">
              <h3 className="font-extrabold text-base text-brand-900 dark:text-white">
                Reviewing Claim Application: SCH-APP-{selectedApp.id.toString().padStart(4, '0')}
              </h3>
              <button onClick={() => setSelectedApp(null)} className="p-1 rounded-lg hover:bg-brand-100 dark:hover:bg-brand-800">
                <FiX className="w-5 h-5 text-brand-400" />
              </button>
            </div>

            {/* Applicant stats */}
            <div className="grid grid-cols-2 gap-4 bg-brand-50 dark:bg-brand-950/40 p-4 border border-brand-200/50 dark:border-brand-800/30 rounded-2xl text-xs">
              <div>
                <span className="text-brand-400 block mb-0.5">Applicant</span>
                <span className="font-bold text-brand-800 dark:text-brand-250 flex items-center gap-1"><FiUser /> {selectedApp.student?.name}</span>
                <span className="text-[10px] text-brand-450 block mt-0.5">{selectedApp.student?.college}</span>
              </div>
              <div>
                <span className="text-brand-400 block mb-0.5">Financial & Merit Parameters</span>
                <span className="font-bold text-brand-800 dark:text-brand-250 block">CGPA: {selectedApp.student?.cgpa}</span>
                <span className="font-bold text-brand-800 dark:text-brand-250 block">Annual Income: ₹{selectedApp.student?.family_income.toLocaleString()}</span>
                <span className="font-bold text-brand-800 dark:text-brand-250 block">Category: {selectedApp.student?.category}</span>
              </div>
            </div>

            {/* Documents upload checklist */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs text-brand-850 dark:text-white flex items-center gap-1.5"><FiInfo /> Uploaded Verification Certificates</h4>
              <div className="flex flex-col gap-2">
                {selectedApp.documents?.length === 0 ? (
                  <p className="text-[10px] text-rose-500 font-bold bg-rose-50/20 p-2 rounded-xl text-center">No credentials files uploaded yet</p>
                ) : (
                  selectedApp.documents.map((doc) => (
                    <div 
                      key={doc.id}
                      className="p-3 border border-brand-200 dark:border-brand-800 rounded-xl flex items-center justify-between gap-4 text-xs"
                    >
                      <div>
                        <span className="font-bold text-brand-800 dark:text-brand-200 capitalize">{doc.document_type.replace('_', ' ')}</span>
                        <span className="text-[10px] text-brand-400 block truncate max-w-[200px]">{doc.file_name}</span>
                      </div>
                      <button
                        onClick={() => downloadFile(doc.id, doc.file_name)}
                        className="px-3 py-1.5 bg-brand-100 hover:bg-brand-200 dark:bg-brand-800 dark:hover:bg-brand-700 text-brand-700 dark:text-white rounded-lg font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <FiDownload className="w-3.5 h-3.5" /> Get File
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Remarks Input */}
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-xs text-brand-500 uppercase">Verification Officer Remarks</label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Specify reasons for approval, rejection comments, or changes checklist..."
                rows={3}
                className="p-3 text-xs border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl outline-none dark:text-white resize-none"
              />
            </div>

            {/* Actions Button panel */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-brand-200 dark:border-brand-800 justify-end text-xs">
              <button
                onClick={() => handleReview(selectedApp.id, 'changes_requested')}
                className="px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/20 dark:border-amber-900 text-amber-700 dark:text-amber-400 font-semibold"
              >
                Request Updates
              </button>
              
              <button
                onClick={() => handleReview(selectedApp.id, 'rejected')}
                className="px-4 py-2.5 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:border-rose-900 text-rose-700 dark:text-rose-455 font-semibold"
              >
                Reject Claim
              </button>

              <button
                onClick={() => handleReview(selectedApp.id, 'approved')}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center gap-1"
              >
                <FiCheckCircle /> Approve Scholarship
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminApplications;
