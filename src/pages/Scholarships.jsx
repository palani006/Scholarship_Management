import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/Loader';
import { useNotification } from '../context/NotificationContext';
import { FiSearch, FiSliders, FiDollarSign, FiClock, FiGrid, FiArrowRight } from 'react-icons/fi';

const Scholarships = () => {
  const { showToast } = useNotification();
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [minAmount, setMinAmount] = useState('');

  const fetchScholarships = async () => {
    try {
      const params = {
        active_only: true,
      };
      if (search) params.search = search;
      if (category !== 'All') params.category = category;
      if (minAmount) params.min_amount = parseFloat(minAmount);

      const res = await api.get('/scholarships/', { params });
      setScholarships(res.data);
    } catch (err) {
      showToast("Error updating scholarship database", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScholarships();
  }, [search, category, minAmount]);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-6 font-sans">
      
      {/* Header info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-900 dark:text-white">Active Scholarship Catalog</h1>
          <p className="text-xs text-brand-450 dark:text-brand-400 mt-1">
            Browse available government schemes and check eligibility criteria.
          </p>
        </div>
      </div>

      {/* Filters bar */}
      <div className="glass p-4 rounded-2xl border border-brand-200/50 dark:border-brand-800/30 flex flex-col md:flex-row gap-4 items-center">
        {/* Search Input */}
        <div className="relative w-full md:flex-1">
          <FiSearch className="absolute top-1/2 left-4 -translate-y-1/2 text-brand-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name, provider or requirements..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-brand-200 dark:border-brand-800 bg-transparent outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm dark:text-white"
          />
        </div>

        {/* Category dropdown */}
        <div className="flex gap-4 w-full md:w-auto">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="flex-1 md:flex-initial p-3 border border-brand-200 dark:border-brand-800 bg-transparent dark:bg-brand-900 rounded-xl text-sm outline-none text-brand-800 dark:text-white"
          >
            <option value="All">All Categories</option>
            <option value="General">General</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
          </select>

          {/* Min Amount filter */}
          <input
            type="number"
            placeholder="Min Funding (₹)..."
            value={minAmount}
            onChange={(e) => setMinAmount(e.target.value)}
            className="flex-1 md:w-40 p-3 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl text-sm outline-none text-brand-800 dark:text-white"
          />
        </div>
      </div>

      {/* Grid List */}
      {scholarships.length === 0 ? (
        <div className="glass rounded-3xl p-16 text-center border border-brand-200/50 dark:border-brand-800/30">
          <FiGrid className="w-12 h-12 text-brand-350 dark:text-brand-750 mx-auto mb-4" />
          <h3 className="font-bold text-brand-800 dark:text-white">No Schemes Found</h3>
          <p className="text-xs text-brand-450 dark:text-brand-400 mt-1">Try modifying your query tags or lowering the funding threshold.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholarships.map((sch) => {
            const daysLeft = Math.ceil((new Date(sch.last_date) - new Date()) / (1000 * 60 * 60 * 24));
            
            return (
              <div 
                key={sch.id}
                className="glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 flex flex-col justify-between hover:shadow-xl dark:hover:shadow-brand-950/20 hover:-translate-y-0.5 transition-all gap-5"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 font-bold uppercase tracking-wider">
                      {sch.category}
                    </span>
                    <span className={`text-xs font-semibold flex items-center gap-1 ${daysLeft > 7 ? 'text-brand-400' : 'text-rose-500 font-bold'}`}>
                      <FiClock /> {daysLeft > 0 ? `${daysLeft} days left` : 'Closed'}
                    </span>
                  </div>

                  <h3 className="font-bold text-brand-850 dark:text-white line-clamp-1">{sch.name}</h3>
                  <span className="text-[10px] text-brand-400 uppercase tracking-wider block font-semibold">{sch.provider}</span>
                  <p className="text-xs text-brand-500 dark:text-brand-400 line-clamp-3 leading-relaxed">{sch.description}</p>
                </div>

                <div className="pt-4 border-t border-brand-200/50 dark:border-brand-800/30 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-brand-400 block uppercase font-medium">Sanctioned</span>
                    <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-450">₹{sch.amount.toLocaleString()}</span>
                  </div>
                  
                  <Link
                    to={`/student/scholarships/${sch.id}`}
                    className="px-4 py-2.5 bg-brand-100 hover:bg-brand-200/80 dark:bg-brand-800/40 dark:hover:bg-brand-700/60 text-brand-700 dark:text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
                  >
                    View Details <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default Scholarships;
