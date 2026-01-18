import React from "react";
import { Routes, Route } from 'react-router-dom';
import Layout from "./components/layout/layout";
import SigninPage from "./components/authentications/signinpage";
import Dashboard from "./components/Dashboard/dashboard";
import PrivateRoute from "./components/authentications/PrivateRoute"; // make sure path is correct

import Ventures from "./pages/Ventures";
import Design from "./pages/Design";
import PlotDetails from "./pages/PlotDetails";
import MyStore from "./pages/Mystore";
import Support from "./pages/Support";
import FaqPage from "./pages/Faqs";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SigninPage />} />
      {/* <Route path="/register" element={<Register />} /> */}
      {/* <Route path="/forgot-password" element={<ForgotPassword />} /> */}

      {/* Protected Routes */}
      <Route
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        {/*  */}
        <Route path="/dashboard" element={<Dashboard />} />
        {/* <Route path="/my-products" element={<Products />} /> */}
        {/* <Route path="/my-store" element={<Mystore />} /> */}
        {/* <Route path="/orders" element={<Orders />} /> */}
        <Route path="/ventures" element={<Ventures />} />
        <Route path="/ventures/design/:ventureId" element={<Design />} />
        <Route path="/ventures/plots/:ventureId" element={<PlotDetails />} />
        <Route path="/faqs/:ventureId" element={<FaqPage />} />
        <Route path="/details" element={<MyStore />} />
        <Route path="/support" element={<Support />} />



      </Route>
    </Routes>
  );
}
