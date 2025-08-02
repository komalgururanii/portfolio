import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { authAPI } from "../utils/api";
import {
  getLocalStorage,
  setLocalStorage,
  removeLocalStorage,
} from "../utils/helpers";

// Admin components
import AdminLogin from "../components/admin/AdminLogin";
import AdminDashboard from "../components/admin/AdminDashboard";
import AdminLayout from "../components/admin/AdminLayout";
import AdminProjects from "../components/admin/AdminProjects";
import AdminTestimonials from "../components/admin/AdminTestimonials";
import AdminContacts from "../components/admin/AdminContacts";
import AdminSkills from "../components/admin/AdminSkills";

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = getLocalStorage("token");
      const savedAdmin = getLocalStorage("admin");

      if (token && savedAdmin) {
        try {
          const response = await authAPI.getProfile();
          setAdmin(response.data.admin);
          setIsAuthenticated(true);
        } catch (error) {
          console.error("Auth check failed:", error);
          removeLocalStorage("token");
          removeLocalStorage("admin");
          setIsAuthenticated(false);
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const handleLogin = (adminData, token) => {
    setLocalStorage("token", token);
    setLocalStorage("admin", adminData);
    setAdmin(adminData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    removeLocalStorage("token");
    removeLocalStorage("admin");
    setAdmin(null);
    setIsAuthenticated(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="loading-dots">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return (
    <AdminLayout admin={admin} onLogout={handleLogout}>
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/projects" element={<AdminProjects />} />
        <Route path="/testimonials" element={<AdminTestimonials />} />
        <Route path="/contacts" element={<AdminContacts />} />
        <Route path="/skills" element={<AdminSkills />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    </AdminLayout>
  );
};

export default Admin;
