import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import api from '../services/api';
import { FiUser, FiPhone, FiMapPin, FiBook, FiAward, FiDollarSign, FiCamera } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Profile = () => {
  const { user, fetchUser } = useAuth();
  const { showToast } = useNotification();
  const student = user?.student_profile;

  const [name, setName] = useState(student?.name || '');
  const [phone, setPhone] = useState(student?.phone || '');
  const [address, setAddress] = useState(student?.address || '');
  const [college, setCollege] = useState(student?.college || '');
  const [branch, setBranch] = useState(student?.branch || '');
  const [year, setYear] = useState(student?.year || '1st Year');
  const [cgpa, setCgpa] = useState(student?.cgpa || 0.0);
  const [familyIncome, setFamilyIncome] = useState(student?.family_income || 0);
  const [category, setCategory] = useState(student?.category || 'General');
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/students/profile', {
        name,
        phone,
        address,
        college,
        branch,
        year,
        cgpa: parseFloat(cgpa),
        family_income: parseFloat(familyIncome),
        category
      });
      showToast("Profile data updated successfully!", "success");
      await fetchUser();
    } catch (err) {
      showToast(err.response?.data?.detail || "Could not save profile details", "error");
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    try {
      await api.post('/students/profile/photo', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      showToast("Avatar image uploaded successfully!", "success");
      await fetchUser();
    } catch (err) {
      showToast("Error uploading profile photo", "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 font-sans space-y-6">
      <h1 className="text-2xl font-extrabold text-brand-900 dark:text-white">Profile Settings</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Photo Card */}
        <div className="glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6 flex flex-col items-center text-center gap-4 h-fit">
          <div className="relative group w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-brand-800 bg-brand-100 dark:bg-brand-900 shadow-lg flex items-center justify-center">
            {student?.photo_url ? (
              <img 
                src={`${(import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/api$/, '')}${student.photo_url}`} 
                alt="Profile Avatar" 
                className="w-full h-full object-cover"
              />
            ) : (
              <FiUser className="w-12 h-12 text-brand-400" />
            )}
            <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white cursor-pointer transition-opacity">
              <FiCamera className="w-6 h-6" />
              <input type="file" onChange={handlePhotoUpload} className="hidden" accept="image/*" />
            </label>
          </div>
          <div>
            <h3 className="font-bold text-brand-800 dark:text-white text-base">{student?.name}</h3>
            <span className="text-xs text-brand-450 dark:text-brand-400 font-medium capitalize">{user?.role_rel.name}</span>
          </div>
          {uploading && <p className="text-xs text-blue-600 animate-pulse">Uploading photo...</p>}
        </div>

        {/* Details Form Card */}
        <div className="md:col-span-2 glass rounded-3xl border border-brand-200/50 dark:border-brand-800/30 p-6">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-xs font-bold text-brand-500 uppercase">Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="p-3.5 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl text-sm outline-none text-brand-800 dark:text-white"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-brand-500 uppercase">Phone Number</label>
              <input 
                type="text" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                className="p-3.5 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl text-sm outline-none text-brand-800 dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-brand-500 uppercase">Social Category</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="p-3.5 border border-brand-200 dark:border-brand-800 bg-transparent dark:bg-brand-900 rounded-xl text-sm outline-none text-brand-800 dark:text-white"
              >
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
              </select>
            </div>

            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-xs font-bold text-brand-500 uppercase">Residential Address</label>
              <textarea 
                value={address} 
                onChange={(e) => setAddress(e.target.value)}
                rows={2}
                className="p-3.5 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl text-sm outline-none text-brand-800 dark:text-white resize-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-brand-500 uppercase">College / Institution</label>
              <input 
                type="text" 
                value={college} 
                onChange={(e) => setCollege(e.target.value)}
                className="p-3.5 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl text-sm outline-none text-brand-800 dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-brand-500 uppercase">Branch of Study</label>
              <input 
                type="text" 
                value={branch} 
                onChange={(e) => setBranch(e.target.value)}
                className="p-3.5 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl text-sm outline-none text-brand-800 dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-brand-500 uppercase">Academic Year</label>
              <select 
                value={year} 
                onChange={(e) => setYear(e.target.value)}
                className="p-3.5 border border-brand-200 dark:border-brand-800 bg-transparent dark:bg-brand-900 rounded-xl text-sm outline-none text-brand-800 dark:text-white"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-brand-500 uppercase">Academic CGPA (0.0 - 10.0)</label>
              <input 
                type="number" 
                step="0.01" 
                min="0" 
                max="10"
                value={cgpa} 
                onChange={(e) => setCgpa(e.target.value)}
                className="p-3.5 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl text-sm outline-none text-brand-800 dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-xs font-bold text-brand-500 uppercase">Annual Family Income (₹)</label>
              <input 
                type="number" 
                value={familyIncome} 
                onChange={(e) => setFamilyIncome(e.target.value)}
                className="p-3.5 border border-brand-200 dark:border-brand-800 bg-transparent rounded-xl text-sm outline-none text-brand-800 dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="sm:col-span-2 mt-4 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20"
            >
              Save Profile Changes
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;
