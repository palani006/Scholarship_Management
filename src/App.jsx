import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';

import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';

import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/404';

// Student Pages
import StudentDashboard from './pages/StudentDashboard';
import Scholarships from './pages/Scholarships';
import ScholarshipDetails from './pages/ScholarshipDetails';
import ApplyScholarship from './pages/ApplyScholarship';
import Chatbot from './pages/Chatbot';
import Profile from './pages/Profile';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminScholarships from './pages/AdminScholarships';
import AdminApplications from './pages/AdminApplications';
import AdminReports from './pages/AdminReports';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-brand-50 dark:bg-brand-950 transition-colors duration-300">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto bg-brand-50/20 dark:bg-brand-950/10">
          <div className="py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              
              {/* Public Routes */}
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Student Routes */}
              <Route 
                element={
                  <ProtectedRoute allowedRoles={['student']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/scholarships" element={<Scholarships />} />
                <Route path="/student/scholarships/:id" element={<ScholarshipDetails />} />
                <Route path="/student/scholarships/:id/apply" element={<ApplyScholarship />} />
                <Route path="/student/applications" element={<StudentDashboard />} /> {/* Fallback to dashboard summary */}
                <Route path="/student/chatbot" element={<Chatbot />} />
                <Route path="/student/profile" element={<Profile />} />
              </Route>

              {/* Admin Routes */}
              <Route 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/scholarships" element={<AdminScholarships />} />
                <Route path="/admin/applications" element={<AdminApplications />} />
                <Route path="/admin/reports" element={<AdminReports />} />
              </Route>

              {/* Fallback */}
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/404" replace />} />

            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;
