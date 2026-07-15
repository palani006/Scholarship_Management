import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import { useNotification } from '../context/NotificationContext';
import { FiPlus, FiEdit, FiTrash2, FiToggleLeft, FiToggleRight, FiX, FiCheck } from 'react-icons/fi';

const AdminScholarships = () => {
  const { showToast } = useNotification();
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [provider, setProvider] = useState('');
  const [description, setDescription] = useState('');
  const [eligibility, setEligibility] = useState('');
  const [incomeLimit, setIncomeLimit] = useState(0);
  const [category, setCategory] = useState('All');
  const [amount, setAmount] = useState(0);
  const [lastDate, setLastDate] = useState('');
  const [requiredDocs, setRequiredDocs] = useState([
    'income_certificate', 'aadhar_card', 'bonafide_certificate', 'marks_memo'
  ]);

  const fetchScholarships = async () => {
    try {
      const res = await api.get('/scholarships/', { params: { active_only: false } });
      setScholarships(res.data);
    } catch (err) {
      showToast("Error reading scholarship listings", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScholarships();
  }, []);

  const handleToggle = async (id) => {
    try {
      const res = await api.patch(`/scholarships/${id}/toggle`);
      setScholarships(prev => prev.map(s => s.id === id ? res.data : s));
      showToast(`Scholarship status updated to ${res.data.is_active ? 'Active' : 'Inactive'}`, "info");
    } catch (err) {
      showToast("Could not update listing status", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this scholarship listing?")) return;
    try {
      await api.delete(`/scholarships/${id}`);
      setScholarships(prev => prev.filter(s => s.id !== id));
      showToast("Scholarship listing removed", "success");
    } catch (err) {
      showToast("Could not delete listing", "error");
    }
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setName('');
    setProvider('');
    setDescription('');
    setEligibility('');
    setIncomeLimit(0);
    setCategory('All');
    setAmount(0);
    setLastDate('');
    setRequiredDocs(['income_certificate', 'aadhar_card', 'bonafide_certificate', 'marks_memo']);
    setShowModal(true);
  };

  const handleOpenEdit = (sch) => {
    setEditingId(sch.id);
    setName(sch.name);
    setProvider(sch.provider);
    setDescription(sch.description);
    setEligibility(sch.eligibility);
    setIncomeLimit(sch.income_limit);
    setCategory(sch.category);
    setAmount(sch.amount);
    setLastDate(sch.last_date.split('T')[0]);
    setRequiredDocs(sch.required_documents.split(','));
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      name,
      provider,
      description,
      eligibility,
      income_limit: parseFloat(incomeLimit),
      category,
      amount: parseFloat(amount),
      last_date: new Date(lastDate).toISOString(),
      required_documents: requiredDocs.join(','),
    };

    try {
      if (editingId) {
        const res = await api.put(`/scholarships/${editingId}`, payload);
        setScholarships(prev => prev.map(s => s.id === editingId ? res.data : s));
        showToast("Scholarship details updated", "success");
      } else {
        const res = await api.post('/scholarships/', payload);
        setScholarships(prev => [res.data, ...prev]);
        showToast("New Scholarship created successfully!", "success");
      }
      setShowModal(false);
    } catch (err) {
      showToast(err.response?.data?.detail || "Could not save scholarship", "error");
    }
  };

  const toggleDocCheck = (doc) => {
    setRequiredDocs(prev => 
      prev.includes(doc) ? prev.filter(d => d !== doc) : [...prev, doc]
    );
  };

  if (loading) return <Loader />;

  const allDocs = ["income_certificate", "caste_certificate", "aadhar_card", "bonafide_certificate", "photo", "marks_memo"];

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-900 dark:text-white">Manage Scholarships</h1>
          <p className="text-xs text-brand-450 dark:text-brand-400 mt-1">Publish funding schemes and review required parameters.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-500/10"
        >
          <FiPlus className="w-4 h-4" /> Create Scholarship
        </button>
      </div>

      {/* Grid table */}
      <div className="glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 overflow-hidden">
        <div className="overflow-x-auto">
          {scholarships.length === 0 ? (
            <p className="text-xs text-brand-400 text-center py-8">No scholarship schemes currently defined.</p>
          ) : (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-brand-200 dark:border-brand-800/50 text-brand-400 font-bold">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Category</th>
                  <th className="pb-3">Reward Grant</th>
                  <th className="pb-3">Income Ceiling</th>
                  <th className="pb-3">Deadline</th>
                  <th className="pb-3">Publish Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-100 dark:divide-brand-800/40">
                {scholarships.map((sch) => (
                  <tr key={sch.id} className="text-brand-700 dark:text-brand-200 hover:bg-brand-50/30 dark:hover:bg-brand-900/10">
                    <td className="py-4 max-w-[200px] truncate pr-2">
                      <span className="font-bold block">{sch.name}</span>
                      <span className="text-[10px] text-brand-400 block">{sch.provider}</span>
                    </td>
                    <td className="py-4 uppercase font-semibold">{sch.category}</td>
                    <td className="py-4 font-bold text-emerald-600 dark:text-emerald-450">₹{sch.amount.toLocaleString()}</td>
                    <td className="py-4">₹{sch.income_limit.toLocaleString()}</td>
                    <td className="py-4">{new Date(sch.last_date).toLocaleDateString()}</td>
                    <td className="py-4">
                      <button onClick={() => handleToggle(sch.id)}>
                        {sch.is_active ? (
                          <span className="flex items-center gap-1 text-emerald-600 font-semibold"><FiToggleRight className="w-6 h-6" /> Active</span>
                        ) : (
                          <span className="flex items-center gap-1 text-brand-400"><FiToggleLeft className="w-6 h-6" /> Deactivated</span>
                        )}
                      </button>
                    </td>
                    <td className="py-4 text-right flex items-center justify-end gap-2.5">
                      <button
                        onClick={() => handleOpenEdit(sch)}
                        className="p-2 bg-brand-100 dark:bg-brand-800 text-brand-600 dark:text-brand-300 rounded-xl hover:bg-brand-200 transition-colors"
                        title="Edit Details"
                      >
                        <FiEdit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(sch.id)}
                        className="p-2 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-455 rounded-xl hover:bg-rose-100 dark:hover:bg-rose-900/20 transition-colors"
                        title="Delete listing"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-950/60 backdrop-blur-md p-4">
          <div className="w-full max-w-2xl bg-white dark:bg-brand-900 rounded-3xl shadow-2xl border border-brand-200 dark:border-brand-800/80 p-6 overflow-y-auto max-h-[90vh] space-y-4">
            
            <div className="flex justify-between items-center border-b border-brand-200 dark:border-brand-800 pb-3">
              <h3 className="font-extrabold text-base text-brand-900 dark:text-white">
                {editingId ? 'Edit Scholarship Listing' : 'Publish New Scholarship'}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded-lg hover:bg-brand-100 dark:hover:bg-brand-800">
                <FiX className="w-5 h-5 text-brand-400 hover:text-brand-600" />
              </button>
            </div>

            <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              
              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="font-bold text-brand-500 uppercase">Scholarship Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="p-3 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl outline-none dark:text-white"
                  required
                />
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="font-bold text-brand-500 uppercase">Sanctioning Provider / Ministry</label>
                <input 
                  type="text" 
                  value={provider} 
                  onChange={(e) => setProvider(e.target.value)}
                  className="p-3 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl outline-none dark:text-white"
                  required
                />
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="font-bold text-brand-500 uppercase">Details / Description</label>
                <textarea 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)}
                  rows={2}
                  className="p-3 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl outline-none dark:text-white resize-none"
                  required
                />
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="font-bold text-brand-500 uppercase">Eligibility Guidelines Summary</label>
                <textarea 
                  value={eligibility} 
                  onChange={(e) => setEligibility(e.target.value)}
                  rows={2}
                  className="p-3 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl outline-none dark:text-white resize-none"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-bold text-brand-500 uppercase">Funding Amount (₹)</label>
                <input 
                  type="number" 
                  value={amount} 
                  onChange={(e) => setAmount(e.target.value)}
                  className="p-3 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl outline-none dark:text-white"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-bold text-brand-500 uppercase">Income Cap Limit (₹)</label>
                <input 
                  type="number" 
                  value={incomeLimit} 
                  onChange={(e) => setIncomeLimit(e.target.value)}
                  className="p-3 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl outline-none dark:text-white"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-bold text-brand-500 uppercase">Target Social Group / Category</label>
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                  className="p-3 border border-brand-200 dark:border-brand-800 bg-transparent dark:bg-brand-900 rounded-xl outline-none dark:text-white"
                >
                  <option value="All">All Categories</option>
                  <option value="General">General</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-bold text-brand-500 uppercase">Last Application Date</label>
                <input 
                  type="date" 
                  value={lastDate} 
                  onChange={(e) => setLastDate(e.target.value)}
                  className="p-3 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl outline-none dark:text-white"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-bold text-brand-500 uppercase block mb-1">Required Verification Certificates</label>
                <div className="grid grid-cols-2 gap-2">
                  {allDocs.map((doc) => (
                    <label 
                      key={doc}
                      onClick={() => toggleDocCheck(doc)}
                      className={`p-2.5 border rounded-xl flex items-center gap-2 cursor-pointer transition-all ${requiredDocs.includes(doc) ? 'border-blue-600 bg-blue-50/20 text-blue-700 dark:text-blue-400 dark:border-blue-800' : 'border-brand-200 dark:border-brand-800 text-brand-500'}`}
                    >
                      <input 
                        type="checkbox" 
                        checked={requiredDocs.includes(doc)} 
                        onChange={() => {}}
                        className="hidden" 
                      />
                      {requiredDocs.includes(doc) && <FiCheck className="w-4 h-4" />}
                      <span className="capitalize">{doc.replace('_', ' ')}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="sm:col-span-2 mt-4 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all"
              >
                {editingId ? 'Save Changes' : 'Publish Scheme Listing'}
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminScholarships;
