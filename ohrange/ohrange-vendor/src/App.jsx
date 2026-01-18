import React from "react";
import { Routes, Route } from 'react-router-dom';
import Layout from "./components/layout/layout";
import SigninPage from "./components/authentications/signinpage";
import Dashboard from "./components/Dashboard/dashboard";
import Settings from "./components/settings/settings";
import ScratchCards from "./components/scratchCards/scratchCards";
import LeaderBoard from "./components/leaderboards/leaderboard";
import Users from "./components/users/users";
import Banners from "./components/banners/banners";
import AdvancedSearch from "./components/search/search";
import User from "./components/user/user";
import DailyReport from "./components/dailystats/Dailystats";
import DayWiseStats from "./components/daywiseReports/DaywiseReport";
import AdminGames from "./components/adminGames/adminGames";
import Categories from "./components/categories/Category";
import SubcategoryManager from "./components/Subcategory/SubCategory";
import Register from "./components/authentications/signuppage";
import PrivateRoute from "./components/authentications/PrivateRoute"; // make sure path is correct
import Mystore from "./pages/Mystore";
import Products from "./pages/Products";
import Support from "./pages/Support";
import ForgotPassword from "./components/authentications/ForgotPassword";
import Orders from "./pages/Orders";
import DeliveryBoys from "./pages/DeliveryBoys";
import Reports from "./pages/Reports";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SigninPage />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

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
        <Route path="/my-products" element={<Products />} />
        <Route path="/my-store" element={<Mystore />} />
        <Route path="/support" element={<Support />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/boys" element={<DeliveryBoys />} />
        <Route path="/reports" element={<Reports />} />

        {/*  */}
        <Route path="/settings" element={<Settings />} />
        <Route path="/scratchcards" element={<ScratchCards />} />
        <Route path="/leaderboard" element={<LeaderBoard />} />
        <Route path="/admin-games" element={<AdminGames />} />
        <Route path="/users" element={<Users />} />
        <Route path="/user/:id" element={<User />} />
        <Route path="/banners" element={<Banners />} />
        <Route path="/search" element={<AdvancedSearch />} />
        <Route path="/daily-stats" element={<DailyReport />} />
        <Route path="/daystats" element={<DayWiseStats />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/subcategories" element={<SubcategoryManager />} />
      </Route>
    </Routes>
  );
}
