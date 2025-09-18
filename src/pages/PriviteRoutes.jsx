// PriviteRoutes.jsx (corrected)
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

// 🔹 Helper to check auth + role
const getUser = () => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");
  const admin = localStorage.getItem("admin");
  const role = localStorage.getItem("role");
  
  if (!token) return null;
  
  if (admin) {
    return { ...JSON.parse(admin), role: "admin" };
  }
  
  return user ? { ...JSON.parse(user), role: role || "user" } : null;
};

const PrivateRoutes = ({ role }) => {
  const user = getUser();

  // Not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Role mismatch
  if (role && user.role !== role) {
    if (role === "admin" && user.role === "user") {
      alert("🚫 This page is not allowed for users!");
    } else {
      alert("🚫 You do not have permission to view this page!");
    }
    return <Navigate to="/" replace />;
  }

  // ✅ Authorized → allow route to load
  return <Outlet />;
};

export default PrivateRoutes;