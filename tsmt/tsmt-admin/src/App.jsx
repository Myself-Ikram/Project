import React from "react";
import { Routes, Route } from 'react-router-dom';
import Layout from "./components/layout/layout";
import SigninPage from "./components/authentications/signinpage";
import Dashboard from "./components/Dashboard/dashboard";
import ProjectApprovalForm from "./components/Dashboard/ProjectApprovalForm";
import ProjectRejectForm from "./components/Dashboard/ProjectRejectionForm";
import ClientsTable from "./components/clients/Clients";
import ClientDetails from "./components/clients/ClientsDetails";
import ProjectOverview from "./components/projectViewDetails/ViewProjectdetail";
import ClientLocations from "./components/clients/ClientLocations";
import ClientStaffTable from "./components/clients/ClientStaff";
import CategoryManager from "./components/categories/Category";
import StaffTable from "./components/staff/Staff";
import ContactDetailsForm from "./components/settings/Settings";
import StateCityManager from "./components/places/Places";
import AdminTable from "./components/admin/Admin";
import States from "./components/states/State";
import ClientMessages from "./components/settings/Support";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SigninPage />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/project/approval" element={<ProjectApprovalForm />} />
        <Route path="/project/rejection" element={<ProjectRejectForm />} />
        <Route path="/clients" element={<ClientsTable />} />
        <Route path="/client/detail" element={<ClientDetails />} />
        <Route path="/client/locations" element={<ClientLocations />} />
        <Route path="/client/staff" element={<ClientStaffTable />} />
        <Route path="/client/project/overview" element={<ProjectOverview />} />
        <Route path="/category" element={<CategoryManager />} />
        <Route path="/staff" element={<StaffTable />} />
        <Route path="/places" element={<States />} />
        <Route path="/admins" element={<AdminTable />} />
        <Route path="/settings" element={<ContactDetailsForm />} />
         <Route path="/support" element={<ClientMessages />} />


        {/* Add other pages here */}
      </Route>
    </Routes>
  );
}
