import React from "react";
import { Routes, Route } from 'react-router-dom';
import Layout from "./components/layout/layout";
import SigninPage from "./components/authentications/signinpage";
import Dashboard from "./components/Dashboard/dashboard";
import ProjectApprovalForm from "./components/Dashboard/ProjectApprovalForm";
import ProjectRejectForm from "./components/Dashboard/ProjectRejectionForm";
import ProjectOverview from "./components/projectViewDetails/ViewProjectdetail";
import StaffTable from "./components/staff/Staff";
import Projects from "./components/projects/Projects";
import InventoryPage from "./components/inventory/Inventory";
import AssetsPage from "./components/asset/Asset";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SigninPage />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/project/approval" element={<ProjectApprovalForm />} />
        <Route path="/project/rejection" element={<ProjectRejectForm />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/project/:projectId" element={<ProjectOverview />} />
        <Route path="/staff" element={<StaffTable />} />
        <Route path="/project/inventory/:projectId" element={<InventoryPage />} />
        <Route path="/project/asset/:projectId" element={<AssetsPage />} />
      </Route>

    </Routes>
  );
}
