import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { FiAward, FiInfo, FiFileText, FiClock, FiShield, FiAlertTriangle, FiArrowLeft } from 'react-icons/fi';

const ScholarshipDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [scholarship, setScholarship] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const student = user?.student_profile;

  const fetchData = async () => {
    try {
      const [schRes, appRes] = await Promise.all([
        api.get(`/scholarships/${id}`),
        api.get('/applications/my-applications')
      ]);
      setScholarship(schRes.data);
      setApplications(appRes.data);
    } catch (err) {
      showToast("Could not load scholarship details", "error");
      navigate('/student/scholarships');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  if (loading) return <Loader />;

  // Checks
  const alreadyApplied = applications.find(a => a.scholarship_id === scholarship.id);
  const isDeadlinePassed = new Date(scholarship.last_date) < new Date();
  const isIncomeIneligible = student && scholarship.income_limit > 0 && student.family_income > scholarship.income_limit;
  
  let eligibilityReason = '';
  if (isIncomeIneligible) {
    eligibilityReason = `Your family income (₹${student.family_income.toLocaleString()}) exceeds the limit of ₹${scholarship.income_limit.toLocaleString()}`;
  } else if (!student) {
    eligibilityReason = "Complete your student profile settings first.";
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 font-sans space-y-6">
      
      {/* Back button */}
      <div>
        <Link 
          to="/student/scholarships"
          className="inline-flex items-center gap-2 text-xs font-semibold text-brand-500 hover:text-brand-800 dark:hover:text-white transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" /> Back to Catalog
        </Link>
      </div>

      <div className="glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 md:p-8 space-y-6">
        
        {/* Banner Details */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-brand-200/50 dark:border-brand-800/30 pb-6">
          <div className="space-y-2">
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 font-bold uppercase tracking-wider">
              {scholarship.category} Category
            </span>
            <h1 className="text-xl md:text-2xl font-extrabold text-brand-900 dark:text-white leading-snug">{scholarship.name}</h1>
            <span className="text-xs text-brand-400 font-semibold block uppercase">{scholarship.provider}</span>
          </div>
          <div className="text-left md:text-right bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30 p-4 rounded-2xl w-fit">
            <span className="text-[10px] text-brand-400 uppercase font-bold block">Sanction Grant</span>
            <span className="text-2xl font-black text-emerald-600 dark:text-emerald-450">₹{scholarship.amount.toLocaleString()}</span>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          
          <div className="space-y-4">
            <div>
              <span className="text-xs text-brand-400 font-bold uppercase block mb-1">Description</span>
              <p className="text-brand-650 dark:text-brand-300 leading-relaxed">{scholarship.description}</p>
            </div>
            
            <div>
              <span className="text-xs text-brand-400 font-bold uppercase block mb-1">Target Eligibility Guidelines</span>
              <p className="text-brand-650 dark:text-brand-300 leading-relaxed">{scholarship.eligibility}</p>
            </div>
          </div>

          <div className="p-5 bg-brand-100/30 dark:bg-brand-900/10 border border-brand-200/50 dark:border-brand-800/10 rounded-2xl h-fit space-y-4">
            <h3 className="font-bold text-brand-800 dark:text-white border-b border-brand-200/50 dark:border-brand-800/20 pb-2 flex items-center gap-1.5"><FiInfo /> Criteria Checklist</h3>
            
            <div className="flex justify-between text-xs">
              <span className="text-brand-400">Income Ceiling:</span>
              <span className="font-bold text-brand-800 dark:text-brand-200">
                {scholarship.income_limit > 0 ? `Under ₹${scholarship.income_limit.toLocaleString()}/yr` : 'No Limit'}
              </span>
            </div>

            <div className="flex justify-between text-xs">
              <span className="text-brand-400">Target Category:</span>
              <span className="font-bold text-brand-800 dark:text-brand-200">{scholarship.category}</span>
            </div>

            <div className="flex justify-between text-xs">
              <span className="text-brand-400">Last Date to Submit:</span>
              <span className="font-bold text-rose-500">{new Date(scholarship.last_date).toLocaleDateString()}</span>
            </div>

            <div className="flex justify-between text-xs items-start">
              <span className="text-brand-400">Required Records:</span>
              <div className="flex flex-col gap-1 text-right">
                {scholarship.required_documents.split(',').map((doc) => (
                  <span key={doc} className="font-bold text-brand-800 dark:text-brand-200 capitalize text-[10px] bg-brand-100 dark:bg-brand-800 px-2 py-0.5 rounded-full">{doc.replace('_', ' ')}</span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Action Panel */}
        <div className="pt-6 border-t border-brand-200/50 dark:border-brand-800/30">
          {alreadyApplied ? (
            <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/55 rounded-2xl flex items-center gap-3">
              <FiShield className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <div className="text-xs">
                You have already submitted an application for this scholarship scheme. 
                <span className="font-bold capitalize ml-1 text-blue-700 dark:text-blue-400">Status: {alreadyApplied.status}</span>.
              </div>
            </div>
          ) : isDeadlinePassed ? (
            <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/55 rounded-2xl flex items-center gap-3">
              <FiAlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-450 flex-shrink-0" />
              <div className="text-xs text-rose-800 dark:text-rose-300">
                Applications are closed. The last submission date has passed.
              </div>
            </div>
          ) : isIncomeIneligible ? (
            <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/55 rounded-2xl flex items-center gap-3">
              <FiAlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-450 flex-shrink-0" />
              <div className="text-xs text-amber-800 dark:text-amber-300">
                You are not eligible for this scholarship: {eligibilityReason}
              </div>
            </div>
          ) : (
            <Link
              to={`/student/scholarships/${scholarship.id}/apply`}
              className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 flex items-center justify-center gap-1.5"
            >
              <FiFileText className="w-4 h-4" /> Start Application Process
            </Link>
          )}
        </div>

      </div>
    </div>
  );
};

export default ScholarshipDetails;
