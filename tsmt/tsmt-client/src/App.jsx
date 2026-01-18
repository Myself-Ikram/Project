import React, { useEffect } from "react";
import { Routes, Route, useNavigate } from 'react-router-dom';
import Layout from "./components/layout/layout";
import SigninPage from "./components/authentications/signinpage";
import Dashboard from "./components/Dashboard/dashboard";
import AuditServices from "./components/AuditServices/AuditServices";
import ProjectOverview from "./components/projectOverview/projectOverview";
import StaffPage from "./components/staffs/staffs";
import RegisterPage from "./components/authentications/register";
import ForgotPasswordPage from "./components/authentications/forgetpassword";
import ResetPasswordPage from "./components/authentications/resetpassword";
import SupportPage from "./components/support";
import ProfilePage from "./components/profile/profile";
import OTPVerificationPage from "./components/authentications/otp";
import InventoryPage from "./components/inventory/Inventory";
import InventoryForm from "./components/inventoryForm/InventoryForm";
import AssetsPage from "./components/asset/Asset";
import AssetForm from "./components/assetForm/AssetForm";
import ProjectsPage from "./components/projects/Projects";
import Payments from "./components/Payments/Payments";

ProjectsPage
function NotFoundRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.clear(); // ✅ Clear all localStorage items
    navigate("/");        // ✅ Redirect to login or home
  }, [navigate]);

  return null; // Optionally return a loader/spinner
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SigninPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/otp" element={<OTPVerificationPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/services" element={<AuditServices />} />
        <Route path="/staffs" element={<StaffPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/project/:id" element={<ProjectOverview />} />
        <Route path="/project/inventory/:projectId" element={<InventoryPage />} />
        <Route path="/project/inventory/form/:projectId/:itemId" element={<InventoryForm />} />
        <Route path="/project/asset/:projectId" element={<AssetsPage />} />
        <Route path="/project/asset/form/:projectId/:itemId" element={<AssetForm />} />
        <Route path="/payments" element={<Payments />} />

      </Route>

      {/* ✅ Catch-All Route for 404 */}
      <Route path="*" element={<NotFoundRedirect />} />
    </Routes>
  );
}
