import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/Loader';
import { useNotification } from '../context/NotificationContext';
import { FiArrowLeft, FiUploadCloud, FiCheckCircle, FiFileText, FiXCircle } from 'react-icons/fi';

const ApplyScholarship = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useNotification();

  const [scholarship, setScholarship] = useState(null);
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploads, setUploads] = useState({}); // Track uploads for each doc type: { income_certificate: { file, status: 'idle'|'uploading'|'done'|'error', name } }

  const fetchScholarship = async () => {
    try {
      const res = await api.get(`/scholarships/${id}`);
      setScholarship(res.data);
      
      // Initialize upload states based on required docs
      const requiredDocs = res.data.required_documents.split(',');
      const initUploads = {};
      requiredDocs.forEach((doc) => {
        initUploads[doc] = { file: null, status: 'idle', name: '' };
      });
      setUploads(initUploads);
    } catch (err) {
      showToast("Error reading scholarship details", "error");
      navigate('/student/scholarships');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScholarship();
  }, [id]);

  const handleStartApplication = async () => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('scholarship_id', id);
      const res = await api.post('/applications/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setApplication(res.data);
      showToast("Application session initialized! Please upload requested documents.", "success");
    } catch (err) {
      showToast(err.response?.data?.detail || "Could not register application session", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileUpload = async (docType, file) => {
    if (!file) return;

    // Update status to uploading
    setUploads((prev) => ({
      ...prev,
      [docType]: { ...prev[docType], file, status: 'uploading', name: file.name },
    }));

    const formData = new FormData();
    formData.append('document_type', docType);
    formData.append('file', file);

    try {
      await api.post(`/applications/${application.id}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setUploads((prev) => ({
        ...prev,
        [docType]: { ...prev[docType], status: 'done' },
      }));
      showToast(`Uploaded ${docType.replace('_', ' ').toUpperCase()}`, "success");
    } catch (err) {
      setUploads((prev) => ({
        ...prev,
        [docType]: { ...prev[docType], status: 'error' },
      }));
      showToast(`Error uploading ${docType.replace('_', ' ')}`, "error");
    }
  };

  if (loading) return <Loader />;

  const requiredDocs = scholarship.required_documents.split(',');
  const allUploaded = Object.values(uploads).every((up) => up.status === 'done');

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6 font-sans space-y-6">
      
      {/* Header bar */}
      <div>
        <Link 
          to={`/student/scholarships/${id}`}
          className="inline-flex items-center gap-2 text-xs font-semibold text-brand-500 hover:text-brand-800 dark:hover:text-white transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" /> Back to details
        </Link>
      </div>

      <div className="glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 md:p-8 space-y-6">
        
        <div>
          <h1 className="text-xl md:text-2xl font-extrabold text-brand-900 dark:text-white">Submit Scholarship Claim</h1>
          <p className="text-xs text-brand-450 dark:text-brand-450 mt-1">Applying for: <strong>{scholarship.name}</strong></p>
        </div>

        {!application ? (
          /* Step 1: Initialise App session */
          <div className="space-y-4 text-center py-8">
            <FiFileText className="w-16 h-16 text-blue-500/10 dark:text-blue-500/20 mx-auto" />
            <p className="text-sm text-brand-650 dark:text-brand-300 max-w-md mx-auto">
              We will initialize your scholarship application session. Once registered, you will be prompted to upload supporting verification documents.
            </p>
            <button
              onClick={handleStartApplication}
              disabled={submitting}
              className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold text-sm transition-all shadow-md shadow-indigo-500/15"
            >
              {submitting ? 'Registering Claims Session...' : 'Confirm and Initialize Claim'}
            </button>
          </div>
        ) : (
          /* Step 2: Upload Documents */
          <div className="space-y-6">
            <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200/50 dark:border-blue-900/40 rounded-2xl">
              <span className="text-xs text-brand-700 dark:text-brand-300">
                Application Session: <strong className="font-mono text-blue-700 dark:text-blue-400">SCH-APP-{application.id.toString().padStart(4, '0')}</strong> initialized. Please upload files below.
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {requiredDocs.map((docType) => {
                const state = uploads[docType] || { status: 'idle', name: '' };
                
                return (
                  <div 
                    key={docType}
                    className="p-4 border border-brand-200 dark:border-brand-800/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="text-xs font-extrabold text-brand-800 dark:text-white uppercase tracking-wider">{docType.replace('_', ' ')}</h4>
                      <p className="text-[10px] text-brand-400 mt-1">Upload verified PDF scan or image</p>
                    </div>

                    <div className="flex items-center gap-3">
                      {state.status === 'done' && (
                        <div className="flex items-center gap-1 text-emerald-600 text-xs font-semibold">
                          <FiCheckCircle className="w-4 h-4" /> Uploaded
                        </div>
                      )}
                      {state.status === 'error' && (
                        <div className="flex items-center gap-1 text-rose-500 text-xs font-semibold">
                          <FiXCircle className="w-4 h-4" /> Retry
                        </div>
                      )}
                      {state.status === 'uploading' && (
                        <div className="text-xs text-blue-600 animate-pulse">Uploading file...</div>
                      )}

                      <label className="px-4 py-2 bg-brand-100 hover:bg-brand-200 dark:bg-brand-800 dark:hover:bg-brand-700 text-brand-700 dark:text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all">
                        <FiUploadCloud /> {state.status === 'done' ? 'Replace' : 'Upload'}
                        <input
                          type="file"
                          onChange={(e) => handleFileUpload(docType, e.target.files[0])}
                          className="hidden"
                          accept=".pdf,.png,.jpg,.jpeg"
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Done CTA */}
            <div className="pt-6 border-t border-brand-200/50 dark:border-brand-800/30 flex justify-end">
              <button
                onClick={() => {
                  showToast("Application submitted successfully!", "success");
                  navigate('/student/dashboard');
                }}
                disabled={!allUploaded}
                className={`px-8 py-3.5 rounded-xl font-semibold text-sm transition-all text-white ${allUploaded ? 'bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-500/10' : 'bg-brand-300 dark:bg-brand-800 cursor-not-allowed text-brand-400'}`}
              >
                Complete Submission
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ApplyScholarship;
