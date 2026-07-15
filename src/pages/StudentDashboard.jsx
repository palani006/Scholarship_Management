import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import api from '../services/api';
import Loader from '../components/Loader';
import { FiAward, FiClock, FiCheckCircle, FiFileText, FiAlertCircle, FiArrowRight, FiDownload } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
  const { user } = useAuth();
  const { showToast } = useNotification();
  const [applications, setApplications] = useState([]);
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);

  const student = user?.student_profile;

  const fetchData = async () => {
    try {
      const [appRes, schRes] = await Promise.all([
        api.get('/applications/my-applications'),
        api.get('/scholarships/')
      ]);
      setApplications(appRes.data);
      setScholarships(schRes.data);
    } catch (err) {
      showToast("Error fetching dashboard statistics", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const downloadReceipt = async (appId, name) => {
    try {
      showToast("Compiling PDF Receipt...", "info");
      const res = await api.get(`/applications/${appId}/receipt`, { responseType: 'blob' });
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = `Receipt_App_${appId}.pdf`;
      link.click();
      showToast("Receipt downloaded successfully!", "success");
    } catch (err) {
      showToast("Could not export PDF receipt", "error");
    }
  };

  if (loading) return <Loader />;

  // Calculate statistics
  const totalApplied = applications.length;
  const pendingCount = applications.filter(a => a.status === 'pending').length;
  const approvedCount = applications.filter(a => a.status === 'approved').length;
  const changesCount = applications.filter(a => a.status === 'changes_requested').length;

  // Filter dynamic recommendations matching income & category
  const recommendations = scholarships.filter(s => {
    if (student) {
      const incomeMatch = student.family_income <= s.income_limit;
      const categoryMatch = s.category.toLowerCase() === 'all' || 
                            s.category.toLowerCase() === 'open' || 
                            s.category.toLowerCase().includes(student.category?.toLowerCase() || '');
      return incomeMatch && categoryMatch && !applications.some(a => a.scholarship_id === s.id);
    }
    return false;
  }).slice(0, 3);

  const isProfileIncomplete = !student?.phone || !student?.college || student?.family_income === 0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-6 font-sans">
      
      {/* Welcome & Profile Banner */}
      <div className="glass p-6 md:p-8 rounded-3xl border border-brand-200/50 dark:border-brand-800/30 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-blue-50/40 via-white to-indigo-50/30 dark:from-brand-900/40 dark:via-brand-950/20 dark:to-indigo-950/20">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-brand-900 dark:text-white">
            Namaste, {student?.name || 'Scholar'}!
          </h1>
          <p className="text-sm text-brand-500 dark:text-brand-400 mt-1">
            Track and check your registered scholarship applications under the National Registry.
          </p>
          {student && (
            <div className="flex flex-wrap gap-4 mt-3 text-xs font-semibold text-brand-600 dark:text-brand-300">
              <span className="px-3 py-1 bg-brand-100/60 dark:bg-brand-800/60 rounded-full">College: {student.college || 'N/A'}</span>
              <span className="px-3 py-1 bg-brand-100/60 dark:bg-brand-800/60 rounded-full">CGPA: {student.cgpa}</span>
              <span className="px-3 py-1 bg-brand-100/60 dark:bg-brand-800/60 rounded-full">Income: ₹{student.family_income.toLocaleString()}</span>
              <span className="px-3 py-1 bg-brand-100/60 dark:bg-brand-800/60 rounded-full">Category: {student.category?.toUpperCase() || 'N/A'}</span>
            </div>
          )}
        </div>
        <div>
          <Link 
            to="/student/profile" 
            className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 transition-all inline-block text-center"
          >
            Update Profile Data
          </Link>
        </div>
      </div>

      {/* Profile Warning */}
      {isProfileIncomplete && (
        <div className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 text-amber-800 dark:text-amber-300 rounded-2xl">
          <FiAlertCircle className="w-5 h-5 flex-shrink-0" />
          <div className="text-xs font-medium">
            <strong>Action Required:</strong> Your profile details are incomplete. Please complete your academic details, category, and family income variables to receive accurate recommendations.
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass p-5 rounded-2xl border border-brand-200/50 dark:border-brand-800/30 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">Applied</span>
            <h3 className="text-2xl font-extrabold text-brand-800 dark:text-white mt-1">{totalApplied}</h3>
          </div>
          <div className="p-3 bg-blue-500/10 dark:bg-blue-500/20 rounded-xl text-blue-600"><FiFileText className="w-5 h-5" /></div>
        </div>

        <div className="glass p-5 rounded-2xl border border-brand-200/50 dark:border-brand-800/30 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">Pending Review</span>
            <h3 className="text-2xl font-extrabold text-brand-800 dark:text-white mt-1">{pendingCount}</h3>
          </div>
          <div className="p-3 bg-amber-500/10 dark:bg-amber-500/20 rounded-xl text-amber-600"><FiClock className="w-5 h-5" /></div>
        </div>

        <div className="glass p-5 rounded-2xl border border-brand-200/50 dark:border-brand-800/30 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">Approved Grants</span>
            <h3 className="text-2xl font-extrabold text-brand-800 dark:text-white mt-1">{approvedCount}</h3>
          </div>
          <div className="p-3 bg-emerald-500/10 dark:bg-emerald-500/20 rounded-xl text-emerald-600"><FiCheckCircle className="w-5 h-5" /></div>
        </div>

        <div className="glass p-5 rounded-2xl border border-brand-200/50 dark:border-brand-800/30 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">Needs Action</span>
            <h3 className="text-2xl font-extrabold text-brand-800 dark:text-white mt-1">{changesCount}</h3>
          </div>
          <div className="p-3 bg-rose-500/10 dark:bg-rose-500/20 rounded-xl text-rose-600"><FiAlertCircle className="w-5 h-5" /></div>
        </div>
      </div>

      {/* Recommended & My Applications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Applications List */}
        <div className="lg:col-span-2 glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 flex flex-col">
          <h2 className="text-lg font-bold text-brand-850 dark:text-white mb-4">My Submitted Claims</h2>
          <div className="flex-1 overflow-x-auto">
            {applications.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <FiFileText className="w-10 h-10 text-brand-300 dark:text-brand-700 mb-3" />
                <p className="text-xs text-brand-400">You haven't applied for any scholarships yet.</p>
                <Link to="/student/scholarships" className="text-xs text-blue-600 dark:text-blue-400 hover:underline mt-2">
                  Browse Scholarships Catalog
                </Link>
              </div>
            ) : (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-brand-200 dark:border-brand-800/50 text-brand-400 font-bold">
                    <th className="pb-3">App ID</th>
                    <th className="pb-3">Scholarship</th>
                    <th className="pb-3">Sanction Amount</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-100 dark:divide-brand-800/40">
                  {applications.map((app) => (
                    <tr key={app.id} className="text-brand-700 dark:text-brand-200 hover:bg-brand-50/30 dark:hover:bg-brand-900/10">
                      <td className="py-4 font-mono font-medium">SCH-APP-{app.id.toString().padStart(4, '0')}</td>
                      <td className="py-4 max-w-[150px] truncate">{app.scholarship?.name}</td>
                      <td className="py-4">₹{app.scholarship?.amount.toLocaleString()}</td>
                      <td className="py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${app.status === 'approved' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' : app.status === 'pending' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400' : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'}`}>
                          {app.status}
                        </span>
                        {app.remarks && (
                          <p className="text-[10px] text-brand-400 mt-1 italic max-w-[150px] truncate">Remarks: {app.remarks}</p>
                        )}
                      </td>
                      <td className="py-4 text-right">
                        <button
                          onClick={() => downloadReceipt(app.id, app.scholarship?.name)}
                          className="p-2 bg-brand-100/50 hover:bg-brand-200/50 dark:bg-brand-800/30 dark:hover:bg-brand-700/40 text-brand-600 dark:text-brand-300 rounded-xl transition-all inline-flex items-center justify-center"
                          title="Download PDF Receipt"
                        >
                          <FiDownload className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Quick Suggestions Panel */}
        <div className="glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 flex flex-col">
          <h2 className="text-lg font-bold text-brand-850 dark:text-white mb-4">Recommended for You</h2>
          <div className="flex-1 flex flex-col gap-4">
            {recommendations.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-6 text-center h-full">
                <FiAward className="w-10 h-10 text-brand-300 dark:text-brand-700 mb-3" />
                <p className="text-xs text-brand-400">No new recommendations found matching your criteria.</p>
              </div>
            ) : (
              recommendations.map((sch) => (
                <div key={sch.id} className="p-4 bg-brand-100/20 dark:bg-brand-900/10 border border-brand-200/50 dark:border-brand-800/20 rounded-2xl flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] px-2 py-0.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 rounded-full font-bold uppercase">{sch.category}</span>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-450">₹{sch.amount.toLocaleString()}</span>
                  </div>
                  <h4 className="text-xs font-bold text-brand-800 dark:text-brand-100 line-clamp-1">{sch.name}</h4>
                  <p className="text-[10px] text-brand-400 line-clamp-2">{sch.description}</p>
                  <Link 
                    to={`/student/scholarships/${sch.id}`}
                    className="mt-1 text-xs text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-1 hover:underline"
                  >
                    View Criteria & Apply <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default StudentDashboard;
