import React from "react";
import { Routes, Route } from 'react-router-dom';
import Layout from "./components/layout/layout";
import SigninPage from "./components/authentications/signinpage";
import Dashboard from "./components/Dashboard/dashboard";
import Users from "./components/users/users";
import Banners from "./components/banners/banners";
import Categories from "./components/categories/Category";
import SubcategoryManager from "./components/Subcategory/SubCategory";
import VendorsList from "./components/vendors/VendorsList";
import CouponManager from "./components/promocodes/Promocodes";
import ProductList from "./components/products/AllProducts";
import DeliveryCostForm from "./components/deliveryCosts/DeliveryCostForm";
import VendorSupportRequest from "./components/vendors/VendorSupport";
import DeliveryBoyList from "./components/deliveryboys/DeliveryBoys";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SigninPage />} />
      <Route element={<Layout />}>
        <Route path="/categories" element={<Categories />} />
        <Route path="/subcategories" element={<SubcategoryManager />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/coupons" element={<CouponManager />} />
        <Route path="/vendors" element={<VendorsList />} />
        <Route path="/deliveryboys" element={<DeliveryBoyList />} />

        <Route path="/users" element={<Users />} />
        <Route path="/banners" element={<Banners />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/deliverytype" element={<DeliveryCostForm />} />
        <Route path="/vendor/support" element={<VendorSupportRequest />} />



        {/* Add other pages here */}
      </Route>
    </Routes>
  );
}
