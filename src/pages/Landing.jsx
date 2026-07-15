import React from 'react';
import { Link } from 'react-router-dom';
import { FiAward, FiUsers, FiShield, FiArrowRight, FiActivity } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Landing = () => {
  return (
    <div className="min-h-screen bg-brand-50 dark:bg-brand-950 text-brand-900 dark:text-brand-100 overflow-hidden relative font-sans">
      
      {/* Background blur effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-400/20 dark:bg-blue-900/30 blur-[80px] pointer-events-none pulse-glow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-400/20 dark:bg-indigo-900/30 blur-[80px] pointer-events-none pulse-glow"></div>

      {/* Header bar */}
      <nav className="relative max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-10 border-b border-brand-200/20 dark:border-brand-800/10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-lg font-black font-sans shadow-lg shadow-indigo-500/20">N</div>
          <span className="font-extrabold text-sm tracking-wide text-brand-900 dark:text-white">NATIONAL SCHOLARSHIP PORTAL</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="px-4 py-2 text-sm font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Login
          </Link>
          <Link to="/register" className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-6"
        >
          <FiAward /> Digital Empowerment Registry for Merit Students
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-brand-900 dark:text-white max-w-4xl"
        >
          Unlocking Funding for the <br/>
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
            Next Generation of Scholars
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg text-brand-600 dark:text-brand-300 mt-6 max-w-2xl font-normal leading-relaxed"
        >
          A state-of-the-art government portal for matching, processing, and auditing educational grants dynamically using rule engines and AI assistant chatbot evaluations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <Link to="/register" className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 hover:-translate-y-0.5 transition-all text-base">
            Apply Online <FiArrowRight className="w-5 h-5" />
          </Link>
          <Link to="/login" className="px-8 py-4 rounded-2xl glass hover:bg-brand-100/50 dark:hover:bg-brand-800/40 text-brand-700 dark:text-brand-200 font-semibold hover:-translate-y-0.5 transition-all text-base">
            Admin Login
          </Link>
        </motion.div>
      </section>

      {/* Feature cards Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="glass p-8 rounded-3xl border border-brand-200/50 dark:border-brand-800/30 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 dark:bg-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <FiUsers className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-brand-800 dark:text-brand-100">AI-Powered Eligibility</h3>
            <p className="text-sm text-brand-600 dark:text-brand-400 leading-relaxed">
              Interact with the chatbot to parse your GPA, category, and family income variables and recommend matching scholarships.
            </p>
          </div>

          <div className="glass p-8 rounded-3xl border border-brand-200/50 dark:border-brand-800/30 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <FiShield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-brand-800 dark:text-brand-100">Secure Document Vault</h3>
            <p className="text-sm text-brand-600 dark:text-brand-400 leading-relaxed">
              Upload credentials (Income, Caste, Aadhar cards) to application profiles under roles-protected directories.
            </p>
          </div>

          <div className="glass p-8 rounded-3xl border border-brand-200/50 dark:border-brand-800/30 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 dark:bg-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <FiActivity className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-brand-800 dark:text-brand-100">Transparent Approvals</h3>
            <p className="text-sm text-brand-600 dark:text-brand-400 leading-relaxed">
              Track processing workflows in real-time, get remarks from verification officers, and download verified receipts.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-8 border-t border-brand-200/20 dark:border-brand-800/10 text-center text-xs text-brand-400">
        © 2026 Ministry of Education & Information Technology. All rights reserved. Managed under National Scholarship Portal (NSP) directives.
      </footer>
    </div>
  );
};

export default Landing;
